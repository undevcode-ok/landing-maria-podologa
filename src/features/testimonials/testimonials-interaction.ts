// Sincroniza el comparador, los paneles y los controles de selección.
import { setupTestimonialsAnimation } from './animations/testimonials.animation';
import { TESTIMONIALS_CONTENT, TREATMENT_CASES } from './data/testimonials.data';

export function setupTestimonials(): void {
	const section = document.querySelector<HTMLElement>('[data-testimonials]');
	if (!section) return;

	const panel = section.querySelector<HTMLElement>('[data-treatment-panel]');
	const selector = section.querySelector<HTMLElement>('[data-treatment-selector]');
	const track = section.querySelector<HTMLElement>('[data-treatment-track]');
	const indicators = section.querySelector<HTMLElement>('[data-treatment-indicators]');
	const status = section.querySelector<HTMLElement>('[data-treatment-status]');
	if (!panel || !selector || !track) return;

	const options = Array.from(track.querySelectorAll<HTMLButtonElement>('[data-treatment-option]'));
	const indicatorButtons = Array.from(indicators?.querySelectorAll<HTMLButtonElement>('[data-treatment-indicator]') ?? []);
	const templates = Array.from(section.querySelectorAll<HTMLTemplateElement>('[data-treatment-template]'));
	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const mobile = window.matchMedia('(width < 48rem)');
	let selected = 0;

	// El rango conserva el teclado nativo y sigue el puntero con la escala del marco.
	const enableComparison = (): void => {
		const frame = panel.querySelector<HTMLElement>('[data-comparison]');
		const range = frame?.querySelector<HTMLInputElement>('[data-comparison-range]');
		if (!frame || !range) return;

		range.value = '50';
		range.hidden = false;
		const updatePosition = (): void => {
			frame.style.setProperty('--comparison-position', `${range.value}%`);
		};
		const moveToPointer = (event: PointerEvent): void => {
			const bounds = frame.getBoundingClientRect();
			range.valueAsNumber = Math.round((event.clientX - bounds.left) / bounds.width * 100);
			updatePosition();
		};
		range.addEventListener('input', updatePosition);
		frame.addEventListener('pointerdown', (event) => {
			if (!event.isPrimary || event.button !== 0) return;
			event.preventDefault();
			range.focus({ preventScroll: true });
			frame.setPointerCapture(event.pointerId);
			moveToPointer(event);
		});
		frame.addEventListener('pointermove', (event) => {
			if (frame.hasPointerCapture(event.pointerId)) moveToPointer(event);
		});
	};

	// Desplaza solo la fila de miniaturas, sin mover la página ni el foco.
	const revealOption = (button: HTMLButtonElement): void => {
		const bounds = track.getBoundingClientRect();
		const option = button.getBoundingClientRect();
		const inset = 5;
		const start = option.left - bounds.left - inset;
		const end = option.right - bounds.right + inset;
		if (start < 0 || end > 0) {
			track.scrollBy({ left: start < 0 ? start : end, behavior: motion.matches ? 'instant' : 'smooth' });
		}
	};

	enableComparison();
	selector.hidden = false;
	if (indicators) indicators.hidden = false;
	const controls = mobile.matches && indicators ? [indicators] : options;
	const animateChange = setupTestimonialsAnimation(section, panel, controls, motion);

	const select = (index: number, reveal = true): void => {
		const treatment = TREATMENT_CASES[index];
		const option = options[index];
		const template = templates[index];
		if (!treatment || !option || !template) return;

		if (reveal) revealOption(option);
		if (index === selected) return;

		const direction = Math.sign(index - selected);
		// Conserva la tarjeta de opiniones, que rota por su cuenta.
		const reviews = panel.querySelector('[data-review-card]');
		panel.replaceChildren(template.content.cloneNode(true), ...(reviews ? [reviews] : []));
		selected = index;
		enableComparison();
		options.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === index)));
		indicatorButtons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === index)));
		if (status) status.textContent = `${TESTIMONIALS_CONTENT.labels.treatment}: ${treatment.title}`;
		animateChange(mobile.matches ? direction : 0);
	};

	// Sigue el movimiento real del mouse y evita desplazar las miniaturas bajo el cursor.
	let lastMousePosition: { x: number; y: number } | undefined;
	track.addEventListener('pointermove', (event) => {
		if (event.pointerType !== 'mouse') return;

		const { clientX, clientY, target } = event;
		if (lastMousePosition?.x === clientX && lastMousePosition.y === clientY) return;
		lastMousePosition = { x: clientX, y: clientY };

		if (!(target instanceof Element)) return;
		const option = target.closest<HTMLButtonElement>('[data-treatment-option]');
		if (option) select(options.indexOf(option), false);
	});
	track.addEventListener('pointerleave', (event) => {
		if (event.pointerType === 'mouse') lastMousePosition = undefined;
	});

	options.forEach((button, index) => button.addEventListener('click', () => select(index)));
	indicatorButtons.forEach((button, index) => button.addEventListener('click', () => select(index, false)));
	if (indicators) setupTreatmentSwipe(section, mobile, (direction) => select(selected + direction, false));
}

/** Reconoce el gesto horizontal iniciado fuera del comparador y de los controles. */
function setupTreatmentSwipe(section: HTMLElement, mobile: MediaQueryList, navigate: (direction: -1 | 1) => void): void {
	let start: { pointerId: number; x: number; y: number } | undefined;

	section.addEventListener('pointerdown', (event) => {
		if (!mobile.matches || !event.isPrimary || event.pointerType === 'mouse' || event.button !== 0) return;
		if (!(event.target instanceof Element) || event.target.closest('[data-comparison], button, a, input')) return;
		start = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
	});
	section.addEventListener('pointerup', (event) => {
		if (start?.pointerId !== event.pointerId) return;
		const dx = event.clientX - start.x;
		const dy = event.clientY - start.y;
		start = undefined;
		if (mobile.matches && Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
			navigate(dx < 0 ? 1 : -1);
		}
	});
	section.addEventListener('pointercancel', (event) => {
		if (start?.pointerId === event.pointerId) start = undefined;
	});
}
