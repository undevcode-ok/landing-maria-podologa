// Centraliza el contenido editable de la presentación profesional.
import type { ImageMetadata } from 'astro';
import fotoUno from '@/assets/about/five.jpeg';
import fotoDos from '@/assets/about/four.jpeg';
import fotoTres from '@/assets/about/three.jpeg';
import fotoCuatro from '@/assets/about/one.jpeg';

// Fotos del carrusel de celular. Con src en null se muestra un espacio reservado.
export const ABOUT_GALLERY: readonly { caption: string; src: ImageMetadata | null }[] = [
	{ caption: 'El consultorio', src: fotoUno },
	{ caption: 'Higiene e instrumental', src: fotoDos },
	{ caption: 'La atención', src: fotoTres },
	{ caption: 'Cuidado en detalle', src: fotoCuatro },
];

export const ABOUT_DATA = {
	// Encabezado visible de la sección.
	title: 'Sobre mí',
	// Texto de presentación visible debajo del encabezado.
	description: 'María Elena Juárez desarrolla su práctica en Avellaneda, con un enfoque centrado en la salud, la prevención y el acompañamiento personalizado. Su trabajo se apoya en la observación detallada, el criterio profesional y una atención consciente de las necesidades reales de cada paciente.\n\nLa experiencia se basa en generar un espacio de confianza, donde el cuidado de los pies se aborda como parte fundamental del bienestar general. Cada atención prioriza la higiene, la precisión y el respeto por los tiempos de cada persona, buscando alivio, comodidad y una mejora sostenida en la calidad de vida.\n\nSu propuesta combina el perfeccionamiento técnico, el trato humano y una mirada integral que entiende al paciente más allá del momento de la consulta.',
	// Nombre y apellido que se muestran en esta tarjeta.
	name: 'María Elena Juárez',
	// Especialidad que se muestra debajo del nombre.
	specialty: 'Técnica en Podología',
	profileImage: {
		// Usá null para el logo circular o indicá una fotografía, por ejemplo '/perfil.webp'.
		src: 'profile.png',
		// Describe la fotografía para quienes usan lectores de pantalla.
		alt: 'Retrato de la profesional',
	},
};
