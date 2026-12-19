// Construye enlaces de indicaciones sin llamar a una API de rutas.
import { CONTACT_CONTENT } from '../data/contact.data';
import type { Coordinates, TravelMode } from '../types/contact.types';

const formatPoint = ([longitude, latitude]: Coordinates): string => `${latitude},${longitude}`;

export function getDirectionsUrl(mode: TravelMode, origin?: Coordinates): string {
	const url = new URL('https://www.google.com/maps/dir/');
	url.searchParams.set('api', '1');
	url.searchParams.set('destination', CONTACT_CONTENT.address);
	url.searchParams.set('travelmode', mode);
	if (origin) url.searchParams.set('origin', formatPoint(origin));
	return url.href;
}
