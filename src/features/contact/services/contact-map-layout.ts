// Mide el espacio que queda para las ventanas entre los controles del mapa móvil.
export function getMobileContactMapInsets(frame: HTMLElement, card: HTMLElement | null): { top: number; bottom: number } {
	const bounds = frame.getBoundingClientRect();
	const overlay = card?.closest('[data-contact-card-position]');
	const office = overlay?.getBoundingClientRect();
	const help = overlay?.querySelector('[data-contact-help] summary')?.getBoundingClientRect();
	const filter = frame.querySelector('[data-contact-line-filter]')?.getBoundingClientRect();
	const zoom = frame.querySelector('.maplibregl-ctrl-top-right .maplibregl-ctrl-group')?.getBoundingClientRect();
	const attribution = frame.querySelector('.maplibregl-ctrl-attrib')?.getBoundingClientRect();
	const top = Math.max(bounds.top + 6, filter?.bottom ?? bounds.top, zoom?.bottom ?? bounds.top);
	const bottom = Math.min(bounds.bottom - 6, office?.top ?? bounds.bottom, help?.top ?? bounds.bottom, attribution?.top ?? bounds.bottom);

	return {
		top: top - bounds.top + 6,
		bottom: bounds.bottom - bottom + 6,
	};
}
