// Carga el módulo cartográfico cerca del viewport y conserva la alternativa estática ante fallos.
import { CONTACT_CONTENT } from './data/contact.data';

export function setupContactMap(): void {
	const frame = document.querySelector<HTMLElement>('[data-contact-map-frame]');
	const canvas = frame?.querySelector<HTMLElement>('[data-contact-map-canvas]');
	const fallback = frame?.querySelector<HTMLElement>('[data-contact-map-fallback]');
	const status = frame?.querySelector<HTMLElement>('[data-contact-map-status]');
	const loadButton = frame?.querySelector<HTMLButtonElement>('[data-contact-map-load]');
	if (!frame || !canvas || !fallback || !status || !loadButton) return;

	const labels = CONTACT_CONTENT.map;
	let loading = false;
	let observer: IntersectionObserver | undefined;
	const load = async (): Promise<void> => {
		if (loading || fallback.hidden) return;
		const requestedWithFocus = document.activeElement === loadButton;
		observer?.disconnect();
		loading = true;
		status.textContent = labels.loading;
		loadButton.setAttribute('aria-disabled', 'true');
		canvas.hidden = false;
		try {
			const { createContactMap } = await import('./services/contact-map.service');
			const focusMap = await createContactMap(frame, canvas);
			canvas.dataset.ready = '';
			if (requestedWithFocus && document.activeElement === loadButton) focusMap();
			fallback.hidden = true;
			status.textContent = '';
		} catch {
			canvas.hidden = true;
			status.textContent = labels.unavailable;
		} finally {
			loading = false;
			loadButton.removeAttribute('aria-disabled');
		}
	};

	loadButton.hidden = false;
	loadButton.addEventListener('click', load);
	if ('IntersectionObserver' in window) {
		observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) void load();
		}, { rootMargin: '240px' });
		observer.observe(frame);
	}
}
