// Define las coordenadas, las paradas y los modos de viaje de la sección.
export type Coordinates = [longitude: number, latitude: number];
export type TravelMode = 'transit' | 'driving' | 'walking';

export interface TransportStop {
	osmId: number;
	name: string;
	coordinates: Coordinates;
	services: readonly {
		line: string;
		destination?: string;
		routeIds: readonly number[];
		routeRefs?: readonly string[];
	}[];
}
