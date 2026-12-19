// Centraliza la identidad, las columnas y los créditos del Footer.
import type { ImageMetadata } from 'astro';
import { BRAND_MONOGRAM_PATH } from '@/lib/constants/brand-mark';
import { CLINIC_ADDRESS, CONTACT_DETAILS } from '@/lib/constants/contact-details';
import { PROFESSIONAL_NAME } from '@/lib/constants/professional-name';
import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';

type FooterImage = string | ImageMetadata;
export type FooterMonogram = { path: string } | { image: FooterImage };

interface FooterColumn {
	id: string;
	title: string;
	hideOnMobile?: boolean;
	links: readonly FooterLink[];
}

interface FooterLink {
	label: string;
	href: string | null;
	placeholder?: string;
	icon?: IconDefinition;
	visibleOn?: 'tablet' | 'desktop';
	openInNewTab?: boolean;
}

export const FOOTER_IDENTITY = {
	// Usá null para el logo compartido, una URL para una imagen remota o un recurso importado desde src/assets.
	logo: null as FooterImage | null,
	professionalName: PROFESSIONAL_NAME,
	description: 'El bienestar comienza por tus pies',
	homeUrl: '#inicio',
	booking: {
		label: 'Reservá tu turno',
		// Editá bookingUrl en contact-details.ts para actualizar la reserva en toda la landing.
		url: CONTACT_DETAILS.bookingUrl,
	},
};

// Conservá el trazado compartido o reemplazá { path } por { image: recursoImportado }.
export const FOOTER_MONOGRAM: FooterMonogram = { path: BRAND_MONOGRAM_PATH };

export const FOOTER_LOCATION = {
	title: 'Ubicación',
	href: '#contacto',
	street: CLINIC_ADDRESS.street,
	city: CLINIC_ADDRESS.city,
};

// Agregá, quitá o reordená columnas y enlaces en estas listas. Cada id debe ser único.
// Configurá el número, el mensaje inicial y el perfil de Instagram en contact-details.ts.
// Un href nulo muestra el estado pendiente sin crear un enlace.
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
	{
		id: 'navigation',
		title: 'Navegación',
		hideOnMobile: true,
		links: [
			{ label: 'Inicio', href: FOOTER_IDENTITY.homeUrl },
			{ label: 'Servicios', href: '#servicios' },
			{ label: 'Sobre mí', href: '#sobre-mi' },
			{ label: 'Resultados', href: '#resultados', visibleOn: 'desktop' },
			{ label: 'Contacto', href: '#contacto' },
		],
	},
	{
		id: 'contact',
		title: 'Contacto',
		links: [
			{
				label: 'WhatsApp',
				href: CONTACT_DETAILS.messageUrl,
				placeholder: 'Número por confirmar',
				icon: faWhatsapp,
				openInNewTab: true,
			},
			{
				label: 'Instagram',
				href: CONTACT_DETAILS.instagramProfileUrl,
				placeholder: 'Perfil por confirmar',
				icon: faInstagram,
				openInNewTab: true,
			},
			{ label: FOOTER_LOCATION.title, href: FOOTER_LOCATION.href, visibleOn: 'tablet' },
		],
	},
];

export const FOOTER_BOTTOM = {
	// El componente agrega el año dinámico entre el símbolo y el nombre de la marca.
	copyright: { symbol: '©', brand: PROFESSIONAL_NAME, suffix: '.' },
	// El corazón queda entre los dos fragmentos. Completá la URL para enlazar el nombre.
	credit: {
		beforeHeart: 'Desarrollado con',
		afterHeart: 'por el equipo de',
		name: 'Undevcode',
		url: 'https://www.undevcode.com/' as string | null,
		suffix: '.',
	},
};
