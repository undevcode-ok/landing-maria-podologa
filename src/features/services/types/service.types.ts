// Define el contenido editable y el recurso visual opcional de cada servicio.
export interface Service {
	id: string;
	order: number;
	title: string;
	description: string;
	visual: {
		src: string;
		alt: string;
		presentation?: 'foot-cutout';
		artwork?: {
			sourceWidth: number;
			sourceHeight: number;
			visibleWidth: number;
			leftInset: number;
			shadowBottom: number;
		};
	} | null;
}
