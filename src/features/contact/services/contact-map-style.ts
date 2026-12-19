// Aplica matices celestes al estilo Positron y conserva intactas las capas de etiquetas.
import type { StyleSpecification } from 'maplibre-gl';

const BACKGROUND = '#f3f8fb';
const FILL_COLORS: Readonly<Record<string, string>> = {
	park: '#e5eeeb',
	water: '#bcd9e8',
	landuse_residential: '#e5eef3',
	building: '#e0e9ef',
};
const LINE_COLORS: Readonly<Record<string, string>> = {
	waterway: '#bdd7e5',
	highway_major_casing: '#d4e0e8',
};

export function styleContactMap(_previous: StyleSpecification | undefined, style: StyleSpecification): StyleSpecification {
	return {
		...style,
		layers: style.layers.map((layer) => {
			if (layer.type === 'background' && layer.id === 'background') {
				return { ...layer, paint: { ...layer.paint, 'background-color': BACKGROUND } };
			}
			if (layer.type === 'fill' && FILL_COLORS[layer.id]) {
				return { ...layer, paint: { ...layer.paint, 'fill-color': FILL_COLORS[layer.id] } };
			}
			if (layer.type === 'line' && LINE_COLORS[layer.id]) {
				return { ...layer, paint: { ...layer.paint, 'line-color': LINE_COLORS[layer.id] } };
			}
			return layer;
		}),
	};
}
