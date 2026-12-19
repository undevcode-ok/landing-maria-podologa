// Completa las plantillas del mapa con datos de cada parada y ajusta su encuadre.
import type { Map as MapLibreMap, Popup } from 'maplibre-gl';
import type { TransportStop } from '../types/contact.types';
import { getDirectionsUrl } from '../utils/directions';
import { getMobileContactMapInsets } from './contact-map-layout';

const EDGE_INSET = 12;

function clonePopup(frame: HTMLElement, kind: 'office' | 'stop', close: () => void): HTMLElement {
	const template = frame.querySelector<HTMLTemplateElement>(`[data-contact-popup-template="${kind}"]`);
	const content = template?.content.firstElementChild?.cloneNode(true);
	if (!(content instanceof HTMLElement)) throw new Error('Falta la plantilla de la ventana del mapa');

	content.querySelector('[data-popup-close]')?.addEventListener('click', close);
	// Los enlaces y controles de la ventana no deben activar el cierre por clic sobre el mapa.
	content.addEventListener('click', (event) => event.stopPropagation());
	return content;
}

export function makeOfficePopup(frame: HTMLElement, close: () => void): HTMLElement {
	return clonePopup(frame, 'office', close);
}

export function makeStopPopup(frame: HTMLElement, stop: TransportStop, close: () => void): HTMLElement {
	const content = clonePopup(frame, 'stop', close);
	const title = content.querySelector<HTMLElement>('[data-popup-stop-name]');
	const walk = content.querySelector<HTMLAnchorElement>('[data-popup-walk]');
	const lines = content.querySelector<HTMLElement>('[data-popup-stop-lines]');
	const list = content.querySelector<HTMLUListElement>('[data-popup-stop-services]');
	if (title) title.textContent = stop.name;
	if (walk) walk.href = getDirectionsUrl('walking', stop.coordinates);
	if (!list) return content;

	const references = new Set(stop.services.flatMap(({ line, routeRefs }) => routeRefs?.length ? routeRefs : [line]));
	if (lines) lines.hidden = references.size === 0;
	for (const reference of references) {
		const badge = document.createElement('li');
		badge.className = 'min-w-8 shrink-0 rounded-full bg-accent/65 px-2 py-0.5 text-center text-xs leading-snug font-bold text-sky-deep';
		badge.textContent = reference;
		list.append(badge);
	}
	return content;
}

// Acota la ventana al mapa y corrige el encuadre al abrirla, sin alterar el zoom.
export function fitContactPopup(map: MapLibreMap, popup: Popup, card: HTMLElement | null): void {
	const canvas = map.getContainer();
	const bounds = canvas.getBoundingClientRect();
	const overlay = card?.getBoundingClientRect();
	const frame = canvas.closest<HTMLElement>('[data-contact-map-frame]');
	const insets = frame && matchMedia('(width < 48rem)').matches
		? getMobileContactMapInsets(frame, card)
		: { top: EDGE_INSET, bottom: EDGE_INSET };
	const top = bounds.top + insets.top;
	const bottom = bounds.bottom - insets.bottom;
	const element = popup.getElement();
	element.style.width = `${Math.min(304, bounds.width - EDGE_INSET * 2)}px`;
	element.style.setProperty('--contact-popup-height', `${bottom - top - 12}px`);
	popup.setLngLat(popup.getLngLat());

	// El primer desplazamiento puede cambiar el anclaje automático de MapLibre.
	for (let attempt = 0; attempt < 3; attempt += 1) {
		const box = element.getBoundingClientRect();
		const besideCard = overlay && box.top < overlay.bottom && box.bottom > overlay.top
			&& box.left < overlay.right && box.right > overlay.left
			&& bounds.right - overlay.right > box.width + EDGE_INSET * 2;
		const left = besideCard ? overlay.right : bounds.left;
		const x = Math.max(0, box.right - (bounds.right - EDGE_INSET))
			- Math.max(0, left + EDGE_INSET - box.left);
		const y = Math.max(0, box.bottom - bottom) - Math.max(0, top - box.top);
		if (Math.abs(x) + Math.abs(y) < 1) break;
		map.panBy([x, y], { duration: 0 });
	}
}
