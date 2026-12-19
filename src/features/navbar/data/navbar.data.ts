// Centraliza el contenido editable de la navegación principal.
// Comparte los destinos de ambas versiones en el orden en que aparecen en la landing.
const NAVBAR_LINKS = [
	{ label: 'Inicio', href: '#inicio' },
	{ label: 'Servicios', href: '#servicios' },
	{ label: 'Sobre mí', href: '#sobre-mi' },
	{ label: 'Resultados', href: '#resultados' },
	{ label: 'Contacto', href: '#contacto' },
] as const;

export const NAVBAR_DATA = {
	// Usá null para el monograma original o indicá una URL como '/logo.svg'.
	logo: {
		src: null as string | null,
		alt: 'Monograma de Podología Integral',
	},
	// Este título se muestra junto al logo.
	title: 'Podologa Maria Elena Juárez',
	links: NAVBAR_LINKS,
	mobileLinks: NAVBAR_LINKS,
	booking: {
		label: 'Reservá tu turno',
		// Editá bookingUrl en src/lib/constants/contact-details.ts para toda la landing.
		href: 'https://flexitaim.com/negocios/maria-elena-juarez',
	},
};
