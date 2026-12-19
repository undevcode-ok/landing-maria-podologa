// Define los recursos y el contenido editable de cada caso.
import type { ImageMetadata } from 'astro';

export interface CaseImage {
	src: string | ImageMetadata;
	alt: string;
	provisional?: boolean;
	credit?: {
		author: string;
		sourceUrl: string;
		license: string;
		licenseUrl: string;
	};
}

export interface TreatmentCase {
	id: string;
	title: string;
	description: string;
	before: CaseImage | null;
	after: CaseImage | null;
	thumbnail: CaseImage | null;
	patient: {
		name: string;
		avatar: CaseImage | null;
		comment: string;
		rating: number | null;
		isDemo?: boolean;
	};
}
