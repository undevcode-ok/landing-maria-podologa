// Inicializa MapLibre y vincula las paradas con los controles y ventanas del mapa.
import { Map as MapLibreMap, Marker, NavigationControl, Popup, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { CONTACT_CONTENT } from '../data/contact.data';
import { TRANSPORT_STOPS } from '../data/transport-stops.data';
import type { Coordinates } from '../types/contact.types';
import { fitContactPopup, makeOfficePopup, makeStopPopup } from './contact-popup';
import { styleContactMap } from './contact-map-style';
import { bindTransportLineFilter } from './transport-line-filter';

const { map: settings, coordinates, professionalName } = CONTACT_CONTENT;

// Encuadra el consultorio en el área libre del mapa.
function getMapPadding(frame: HTMLElement, card: HTMLElement | null) {
	if (matchMedia('(width < 48rem)').matches) {
		const { width, height } = frame.getBoundingClientRect();
		// El marcador conserva su geolocalización y se encuadra al 52 % del ancho y 46 % del alto.
		return { top: 0, right: 0, bottom: height * .076, left: width * .033 };
	}

	const overlay = card?.getBoundingClientRect();
	if (!overlay) return { top: 12, right: 16, bottom: 16, left: 16 };

	const left = Math.max(16, overlay.right - frame.getBoundingClientRect().left + 14);
	return { top: 12, right: 16, bottom: 24, left };
}

function waitForMap(map: MapLibreMap): Promise<void> {
	return new Promise((resolve, reject) => {
		// Las teselas individuales pueden fallar temporalmente. La alternativa aparece si la carga inicial se agota.
		const timer = window.setTimeout(() => {
			map.off('load', onLoad);
			reject(new Error('La cartografía no terminó de cargar'));
		}, 15000);
		const onLoad = (): void => {
			window.clearTimeout(timer);
			resolve();
		};
		map.once('load', onLoad);
	});
}

export async function createContactMap(frame: HTMLElement, canvas: HTMLElement): Promise<() => void> {
	const template = frame.querySelector<HTMLTemplateElement>('[data-contact-marker-template]');
	const office = template?.content.querySelector('button')?.cloneNode(true) as HTMLButtonElement | undefined;
	if (!office) throw new Error('Falta el marcador del consultorio');

	setWorkerUrl(workerUrl);
	const card = frame.closest('[data-contact]')?.querySelector<HTMLElement>('[data-contact-card]') ?? null;
	const map = new MapLibreMap({
		container: canvas,
		style: settings.style,
		transformStyle: styleContactMap,
		center: coordinates,
		zoom: settings.initialZoom,
		cooperativeGestures: true,
		dragRotate: false,
		touchPitch: false,
		attributionControl: { compact: false },
		locale: {
			'Map.Title': settings.label,
			'NavigationControl.ZoomIn': settings.zoomIn,
			'NavigationControl.ZoomOut': settings.zoomOut,
			'CooperativeGesturesHandler.WindowsHelpText': settings.wheelHint,
			'CooperativeGesturesHandler.MacHelpText': settings.macWheelHint,
			'CooperativeGesturesHandler.MobileHelpText': settings.touchHint,
		},
	});

	try {
		map.setPadding(getMapPadding(frame, card));
		await waitForMap(map);
		map.touchZoomRotate.disableRotation();
		map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
		applyZoomIcons(frame, canvas);
		const fitOpenPopup = addMarkers(map, frame, card, office);
		prepareAttributionLinks(map);

		// Conserva el encuadre útil al cambiar el ancho o las dimensiones de la tarjeta.
		const layout = new ResizeObserver(() => {
			map.resize();
			map.setPadding(getMapPadding(frame, card));
			fitOpenPopup();
		});
		layout.observe(frame);
		if (card) layout.observe(card);
		const legend = frame.querySelector('.contact-map-legend');
		if (legend) layout.observe(legend);
		const filter = frame.querySelector('[data-contact-line-filter]');
		if (filter) layout.observe(filter);
		map.once('remove', () => layout.disconnect());

		return () => office.focus({ preventScroll: true });
	} catch (error) {
		map.remove();
		throw error;
	}
}

// Cambia solo el gráfico de los botones nativos de MapLibre.
function applyZoomIcons(frame: HTMLElement, canvas: HTMLElement): void {
	const icons = frame.querySelector<HTMLTemplateElement>('[data-contact-zoom-icons]')?.content;
	if (!icons) return;

	for (const [control, name] of [['zoom-in', 'plus'], ['zoom-out', 'minus']]) {
		const icon = icons.querySelector(`[data-icon="${name}"]`);
		if (icon) canvas.querySelector(`.maplibregl-ctrl-${control} .maplibregl-ctrl-icon`)?.replaceChildren(icon.cloneNode(true));
	}
}

// Omite el crédito opcional del proveedor y conserva las atribuciones de los datos.
function prepareAttributionLinks(map: MapLibreMap): void {
	const corner = map.getContainer().querySelector('.maplibregl-ctrl-bottom-right');
	if (!corner) return;

	const update = (): void => {
		corner.querySelectorAll<HTMLAnchorElement>('.maplibregl-ctrl-attrib a').forEach((link) => {
			if (/^https?:\/\/(?:www\.)?openfreemap\.org(?:\/|$)/i.test(link.href)) {
				link.remove();
				return;
			}
			link.target = '_blank';
			link.rel = 'noopener noreferrer';
		});
	};
	update();
	const observer = new MutationObserver(update);
	observer.observe(corner, { childList: true, subtree: true });
	map.once('remove', () => observer.disconnect());
}

function addMarkers(map: MapLibreMap, frame: HTMLElement, card: HTMLElement | null, office: HTMLButtonElement): () => void {
	let popup: Popup | undefined;
	let activeButton: HTMLButtonElement | undefined;

	const close = (restoreFocus = false): void => {
		const previous = activeButton;
		popup?.remove();
		popup = undefined;
		previous?.setAttribute('aria-expanded', 'false');
		activeButton = undefined;
		if (restoreFocus) previous?.focus({ preventScroll: true });
	};

	const bindMarker = (
		button: HTMLButtonElement,
		position: Coordinates,
		label: string,
		buildContent: (onClose: () => void) => HTMLElement,
		offset: number,
	): Marker => {
		button.setAttribute('aria-label', label);
		button.setAttribute('aria-expanded', 'false');
		const marker = new Marker({ element: button }).setLngLat(position);
		button.addEventListener('click', (event) => {
			event.stopPropagation();
			if (activeButton === button) {
				close(event.detail === 0);
				return;
			}

			close();
			activeButton = button;
			button.setAttribute('aria-expanded', 'true');
			const content = buildContent(() => close(true));
			popup = new Popup({
				closeButton: false,
				closeOnClick: false,
				focusAfterOpen: false,
				className: 'contact-map-popup',
				maxWidth: 'none',
				padding: { top: 12, right: 12, bottom: 12, left: 12 },
				offset,
			}).setLngLat(position).setDOMContent(content).addTo(map);
			fitContactPopup(map, popup, card);
			if (event.detail === 0) content.querySelector('button')?.focus({ preventScroll: true });
		});
		return marker;
	};

	bindMarker(office, coordinates, professionalName, (onClose) => makeOfficePopup(frame, onClose), office.offsetHeight / 2).addTo(map);
	const stopMarkers = TRANSPORT_STOPS.map((stop) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'contact-stop-marker';
		const marker = bindMarker(button, stop.coordinates, stop.name, (onClose) => makeStopPopup(frame, stop, onClose), 9);
		return { stop, marker };
	});
	const unbind = bindTransportLineFilter(frame, (line) => {
		if (activeButton && activeButton !== office) close();
		for (const { stop, marker } of stopMarkers) {
			if (line && stop.services.some((service) => service.line === line)) marker.addTo(map);
			else marker.remove();
		}
	});
	map.once('remove', unbind);

	map.on('click', () => close());
	map.getContainer().addEventListener('keydown', (event) => {
		if (event.key !== 'Escape' || !popup) return;
		event.preventDefault();
		close(true);
	});
	return () => {
		if (popup) fitContactPopup(map, popup, card);
	};
}
