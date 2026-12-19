// Centraliza el título de la sección y el contenido de las tarjetas.
import skinPathologies from '@/assets/skin-pathologies.png?url';
import nailPathologies from '@/assets/nail-pathologies.png?url';
import diabeticFoot from '@/assets/diabetic-foot.png?url';
import customInsoles from '@/assets/custom-insoles.png?url';
import type { Service } from '../types/service.types';

// Título que aparece encima del carrusel.
export const SERVICES_TITLE = 'Servicios';

// Agregá o quitá objetos para cambiar la cantidad de servicios.
// Usá un id único y estable, sin espacios. La numeración sigue el campo order, de menor a mayor.
// Editá title y description para cambiar los textos de cada tarjeta.
// Visual admite { src: '/ruta/recurso.webp', alt: 'Descripción de la imagen' }.
// Dejá visual en null para mostrar el placeholder, o usá alt vacío si la imagen es decorativa.
export const SERVICES: readonly Service[] = [
	{
		id: 'podiatry-consultation',
		order: 1,
		title: 'Patologías dérmicas de los pies',
		description: 'Evaluamos el estado de tus pies y conversamos sobre las molestias y cuidados de cada día.',
		// Aplica el acabado del PNG transparente de la primera tarjeta.
		visual: {
			src: skinPathologies,
			alt: 'Ilustración de un pie con una lupa sobre una zona de piel reseca.',
			presentation: 'foot-cutout',
		},
	},
	{
		id: 'nail-care',
		order: 2,
		title: 'Patologías de las uñas',
		description: 'Corte y cuidado profesional de las uñas, con orientación para mantenerlas en buen estado.',
		visual: {
			src: nailPathologies,
			alt: 'Ilustración de un pie con una lupa que amplía la uña del dedo gordo.',
			presentation: 'foot-cutout',
			// Compensa el margen transparente del recurso y ubica la sombra debajo del pie.
			artwork: { sourceWidth: 1535, sourceHeight: 1024, visibleWidth: 1076, leftInset: 167, shadowBottom: 9 },
		},
	},
	{
		id: 'skin-care',
		order: 3,
		title: 'Cuidados del pie diabético',
		description: 'Atención de durezas, callosidades y resequedad, con pautas de cuidado para tu rutina.',
		visual: {
			src: diabeticFoot,
			alt: 'Ilustración de un pie con una lupa que muestra una grieta en la piel.',
			presentation: 'foot-cutout',
			// Compensa los márgenes transparentes para igualar el ancho visual de las ilustraciones.
			artwork: { sourceWidth: 1536, sourceHeight: 1024, visibleWidth: 1009, leftInset: 236, shadowBottom: 0 },
		},
	},
	{
		id: 'preventive-podiatry',
		order: 4,
		title: 'Plantillas personalizadas',
		description: 'Revisiones y recomendaciones adaptadas a tu calzado, tus actividades y tu forma de caminar.',
		visual: {
			src: customInsoles,
			alt: 'Ilustración de un pie apoyado sobre una plantilla anatómica azul y blanca.',
			presentation: 'foot-cutout',
			// Centra la silueta visible descontando los márgenes transparentes del recurso.
			artwork: { sourceWidth: 1536, sourceHeight: 1024, visibleWidth: 1070, leftInset: 221, shadowBottom: 0 },
		},
	},
];
