// Centraliza los textos, las imágenes y el orden de los casos de la sección.
import type { CaseImage, TreatmentCase } from '../types/testimonials.types';
import wartBeforeImage from '@/assets/testimonials/verruga/antes.jpeg';
import wartAfterImage from '@/assets/testimonials/verruga/despues.jpeg';
import ingrownToeNailBeforeImage from '@/assets/testimonials/encarnado/antes.jpeg';
import ingrownToeNailAfterImage from '@/assets/testimonials/encarnado/despues.jpeg';

export const TESTIMONIALS_CONTENT = {
	title: 'Resultados y',
	highlight: 'experiencias',
	description: 'Conocé los tratamientos podológicos. Los casos y recomendaciones se incorporarán próximamente.',
	labels: {
		before: 'Antes',
		after: 'Después',
		compare: 'Posición del comparador de antes y después',
		imagePending: 'Imagen provisional',
		provisionalPhotos: 'Fotos provisionales de terceros',
		patientPending: 'Paciente pendiente',
		commentPending: 'Testimonio pendiente de publicación',
		ratingPending: 'Valoración pendiente',
		treatment: 'Tratamiento',
		selector: 'Seleccionar tratamiento',
		swipeHint: 'Deslizá para conocer otros tratamientos',
	},
};

// Externa: asigná { src: 'https://ejemplo.com/foto.jpg', alt: 'Descripción de la foto' }.
// Local: import afterPhoto from '@/assets/testimonials/after.webp';
// Luego asigná { src: afterPhoto, alt: 'Descripción de la foto' }.
// Ambas opciones admiten PNG, JPG, WebP y AVIF. Usá provisional y credit para recursos de referencia.

const callusesBefore: CaseImage = {
	src: '/testimonials/verruga/antes.webp',
	alt: 'Planta del pie con verruga.',
	provisional: true,
};

const callusesAfter: CaseImage = {
	src: '/testimonials/verruga/despues.webp',
	alt: 'Planta del pie después del tratamiento de la verruga.',
	provisional: true,
};

const ingrownBefore: CaseImage = {
	src: '/testimonials/encarnado/antes.webp',
	alt: 'Dedo gordo con una uña encarnada.',
	provisional: true,
};

const ingrownAfter: CaseImage = {
	src: '/testimonials/encarnado/despues.webp',
	alt: 'Dedo gordo después del procedimiento de Vandenbos.',
	provisional: true,
};

const fungusBefore: CaseImage = {
	src: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Onicomicose_2011.JPG',
	alt: 'Pie con onicomicosis en la uña del dedo gordo.',
	provisional: true,
	credit: {
		author: 'DAR7',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Onicomicose_2011.JPG',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
};

const fungusAfter: CaseImage = {
	src: 'https://upload.wikimedia.org/wikipedia/commons/8/84/A_patient%27s_left_foot_-_after_ten_weeks_of_Terbinafine_oral_treatment.png',
	alt: 'Pie izquierdo durante un tratamiento para la onicomicosis.',
	provisional: true,
	credit: {
		author: 'Dandandandandandandan2014',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_patient%27s_left_foot_-_after_ten_weeks_of_Terbinafine_oral_treatment.png',
		license: 'CC BY-SA 4.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
	},
};

// Para un encuadre uniforme, usá fotos de antes y después con la misma proporción y perspectiva.
// Conservá null en los recursos pendientes y vacíos los textos sin información publicada.
// La valoración admite un número entero de 0 a 5, o null si está pendiente.
// Usá isDemo para identificar los perfiles, comentarios y valoraciones ficticios.
// Agregá, quitá o reordená entradas en esta lista. Cada id debe ser único.
export const TREATMENT_CASES: readonly TreatmentCase[] = [
		{
		id: 'calluses',
		title: 'verruga plantar mosaico',
		description: 'Infección por HPV que provoca múltiples verrugas plantares agrupadas.',
		before: callusesBefore,
		after: callusesAfter,
		thumbnail: callusesAfter,
		patient: {
			name: 'Mariana Gómez.',
			avatar: { src: 'https://randomuser.me/api/portraits/women/41.jpg', alt: '' },
			comment: 'Excelente atención, muy amable y profesional. Mis pies se sienten mucho más suaves y cómodos al caminar',
			rating: 5,
			isDemo: true,
		},
	},
	{
		id: 'ingrown-nail',
		title: 'Uña encarnada',
		description: 'La onicocriptosis es cuando el borde de la uña se clava en la piel, causando dolor e inflamación.',
		before: ingrownBefore,
		after: ingrownAfter,
		thumbnail: ingrownAfter,
		patient: {
			name: 'Martín Rodríguez',
			avatar: { src: 'https://randomuser.me/api/portraits/men/32.jpg', alt: '' },
			comment: 'Me explicó todo el procedimiento con mucha paciencia. Me sentí cómodo durante toda la consulta',
			rating: 5,
			isDemo: true,
		},
	},
	{
		id: 'nail-fungus',
		title: 'Hongos en uñas',
		description: 'Evaluación y seguimiento de las uñas afectadas.',
		before: fungusBefore,
		after: fungusAfter,
		thumbnail: fungusAfter,
		patient: {
			name: 'Silvia Fernández',
			avatar: { src: 'https://randomuser.me/api/portraits/women/65.jpg', alt: '' },
			comment: 'Muy buena atención y dedicación. Me brindó recomendaciones claras para continuar con el cuidado de mis uñas en casa',
			rating: 5,
			isDemo: true,
		},
	},
];
