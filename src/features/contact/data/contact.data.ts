// Centraliza la ubicación, el mapa y los textos editables de Contacto.
import type { ImageMetadata } from 'astro';
import { CLINIC_ADDRESS, CONTACT_DETAILS } from '@/lib/constants/contact-details';
import { PROFESSIONAL_NAME } from '@/lib/constants/professional-name';
import type { Coordinates, TravelMode } from '../types/contact.types';

// Estos dos fragmentos forman también la dirección enviada a Google Maps.
const { street: clinicStreet, city: clinicCity } = CLINIC_ADDRESS;
const clinicLocality = `${clinicCity}, Argentina (1870)`;

export const CONTACT_CONTENT = {
	title: 'Contacto y',
	highlight: 'ubicación',
	description: 'Encontrá el consultorio y las paradas de colectivo cercanas.',
	professionalName: PROFESSIONAL_NAME,
	address: `${clinicStreet}, ${clinicLocality}`,
	// Georef ubicó GRL PAZ 164 en Avellaneda el 10/12/2026. El punto de OpenStreetMap queda a unos 34 m.
	// MapLibre utiliza el orden [longitud, latitud].
	coordinates: [-58.36263939316838, -34.66635308208736] as Coordinates,
	map: {
		style: 'https://tiles.openfreemap.org/styles/positron',
		initialZoom: 15.5,
		// Dejá null para reutilizar el logo circular negro. También podés usar una URL o una imagen importada.
		markerImage: null as ImageMetadata | string | null,
		label: 'Mapa interactivo del consultorio y paradas de colectivo',
		load: 'Cargar mapa interactivo',
		loading: 'Cargando mapa…',
		unavailable: 'El mapa interactivo no está disponible.',
		wheelHint: 'Usá Ctrl y la rueda para ampliar el mapa',
		macWheelHint: 'Usá ⌘ y la rueda para ampliar el mapa',
		touchHint: 'Usá dos dedos para mover el mapa',
		zoomIn: 'Acercar',
		zoomOut: 'Alejar',
		close: 'Cerrar ventana',
		help: 'Ayuda del mapa',
		lineFilter: {
			title: 'Líneas',
			buttonLabel: 'Línea',
		},
		legend: {
			title: 'Explorá cómo llegar',
			office: 'Consultorio',
			stops: 'Paradas de colectivo',
			hint: 'Seleccioná una línea de colectivo para visualizar sus paradas y conocer cómo llegar al consultorio.',
			mobileHint: 'Elegí una línea de colectivo para ver sus paradas.',
		},
	},
	// Actualizá el enlace de reserva compartido en contact-details.ts.
	card: {
		addressLabel: 'Visitá nuestro consultorio',
		street: clinicStreet,
		locality: clinicLocality,
		booking: { label: 'Reservá tu turno', href: CONTACT_DETAILS.bookingUrl },
	},
	directions: {
		label: 'Cómo llegar',
		modes: [
			{ label: 'Colectivo', mode: 'transit' },
			{ label: 'Auto', mode: 'driving' },
			{ label: 'A pie', mode: 'walking' },
		] satisfies { label: string; mode: TravelMode }[],
	},
	// Los textos de estas ventanas se pueden editar sin cambiar los marcadores ni las paradas.
	officePopup: {
		label: 'Consultorio',
		name: 'María Elena Juárez',
		specialty: 'Técnica en Podología',
		street: clinicStreet,
		locality: `${clinicCity} (1870)`,
		directionsCredit: 'Indicaciones mediante Google Maps',
	},
	stopPopup: {
		label: 'Parada de colectivo',
		lines: 'Líneas registradas',
		walk: 'Ver recorrido a pie',
	},
};
