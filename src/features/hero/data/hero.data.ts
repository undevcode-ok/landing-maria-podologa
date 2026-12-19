// Centraliza los textos y los destinos editables del Hero.
import { CONTACT_DETAILS } from '@/lib/constants/contact-details';

export const HERO_DATA = {
	// Subtítulo superior. El estilo del Hero lo muestra en mayúsculas.
	eyebrow: 'Atención podológica profesional',
	title: {
		// Primera línea del título en escritorio.
		firstLine: 'El bienestar comienza',
		// Texto de la segunda línea antes del destacado.
		beforeHighlight: 'por ',
		// Fragmento que el Hero muestra en cursiva.
		highlight: 'tus pies',
		// Texto o puntuación después del destacado.
		afterHighlight: '.',
	},
	// Descripción debajo del título.
	description: 'Cuidamos la salud de tus pies para acompañarte en cada paso.',
	booking: {
		// Texto del botón principal.
		label: 'Reservá tu turno',
		// Editá bookingUrl en src/lib/constants/contact-details.ts para cambiar el destino.
		href: 'https://flexitaim.com/negocios/maria-elena-juarez',
	},
	secondaryAction: {
		// Texto del botón secundario.
		label: 'Conocé más',
		// Editá el destino o usá null para deshabilitar el botón.
		href: '#servicios' as string | null,
	},
};
