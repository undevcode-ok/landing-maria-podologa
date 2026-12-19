// Centraliza los textos, las imágenes y el orden de los casos de la sección.
import type { CaseImage, TreatmentCase } from '../types/testimonials.types';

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
	src: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Calluses.jpg',
	alt: 'Plantas de los pies con callosidades.',
	provisional: true,
	credit: {
		author: 'Jmarchn',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Calluses.jpg',
		license: 'CC BY-SA 3.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
	},
};

const callusesAfter: CaseImage = {
	src: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Bottom_of_feet.jpg',
	alt: 'Vista de las plantas de dos pies.',
	provisional: true,
	credit: {
		author: 'Candy Lee',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bottom_of_feet.jpg',
		license: 'CC BY 2.0',
		licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
	},
};

const ingrownBefore: CaseImage = {
	src: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Vandenbosbefore.JPG',
	alt: 'Dedo gordo con una uña encarnada.',
	provisional: true,
	credit: {
		author: 'Flydochc',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vandenbosbefore.JPG',
		license: 'CC BY-SA 3.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
	},
};

const ingrownAfter: CaseImage = {
	src: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Vandenbosafter.jpg',
	alt: 'Dedo gordo después del procedimiento de Vandenbos.',
	provisional: true,
	credit: {
		author: 'Flydochc',
		sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vandenbosafter.jpg',
		license: 'CC BY-SA 3.0',
		licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
	},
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
		title: 'Durezas y grietas',
		description: 'Cuidado de la piel engrosada y de los talones agrietados.',
		before: callusesBefore,
		after: callusesAfter,
		thumbnail: callusesAfter,
		patient: {
			name: 'Laura M.',
			avatar: { src: 'https://api.dicebear.com/9.x/personas/svg?seed=Laura', alt: '' },
			comment: 'Excelente atención, muy amable y profesional. Mis pies se sienten mucho más suaves y cómodos al caminar',
			rating: 5,
			isDemo: true,
		},
	},
	{
		id: 'ingrown-nail',
		title: 'Uña encarnada',
		description: 'Atención podológica del borde de la uña.',
		before: ingrownBefore,
		after: ingrownAfter,
		thumbnail: ingrownAfter,
		patient: {
			name: 'Carlos R.',
			avatar: { src: 'https://api.dicebear.com/9.x/personas/svg?seed=Carlos', alt: '' },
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
			name: 'Patricia G.',
			avatar: { src: 'https://api.dicebear.com/9.x/personas/svg?seed=Patricia', alt: '' },
			comment: 'Muy buena atención y dedicación. Me brindó recomendaciones claras para continuar con el cuidado de mis uñas en casa',
			rating: 5,
			isDemo: true,
		},
	},
];
