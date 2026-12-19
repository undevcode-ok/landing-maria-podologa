// Centraliza la dirección del consultorio y los destinos de contacto compartidos.
export const CLINIC_ADDRESS = {
	street: 'General Paz 164',
	city: 'Avellaneda, Buenos Aires',
};

interface ContactDetails {
	address: string;
	hours: string;
	booking: string;
	whatsappNumber: string | null;
	whatsappMessage: string;
	instagramUrl: string | null;
	readonly messageUrl: string | null;
	readonly instagramProfileUrl: string | null;
	bookingUrl: string | null;
}

export const CONTACT_DETAILS: ContactDetails = {
	address: 'Dirección por confirmar',
	hours: 'Horarios por confirmar',
	booking: 'Enlace por confirmar',
	// Completá el número de WhatsApp en formato internacional, con código de país. Null deja el icono pendiente.
	whatsappNumber: '+54 9 11 28323961',
	// Dejá este texto vacío para abrir la conversación sin un mensaje inicial.
	whatsappMessage: '¡Hola, María Elena! Estuve viendo tu página web y me gustaría realizar una consulta.',
	// Pegá la URL HTTPS completa del perfil en instagram.com. Null deja el icono pendiente.
	instagramUrl: 'https://www.instagram.com/podologauba.mariaelena/',
	bookingUrl: 'https://flexitaim.com/negocios/maria-elena-juarez',

	/** Convierte el número internacional en un enlace directo y codifica el mensaje opcional. */
	get messageUrl() {
		const number = this.whatsappNumber?.replace(/[\s()-]/g, '').replace(/^\+/, '');
		if (!number || !/^[1-9]\d{1,14}$/.test(number)) return null;

		const url = `https://wa.me/${number}`;
		const message = this.whatsappMessage.trim();
		return message ? `${url}?text=${encodeURIComponent(message)}` : url;
	},

	/** Admite destinos HTTPS de Instagram con una ruta de perfil. */
	get instagramProfileUrl() {
		const url = URL.parse(this.instagramUrl?.trim() ?? '');
		if (!url || !['https://instagram.com', 'https://www.instagram.com'].includes(url.origin)) return null;

		return /^\/[\w.]+\/?$/.test(url.pathname) ? url.href : null;
	},
};
