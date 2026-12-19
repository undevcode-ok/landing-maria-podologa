// Coordina el diálogo móvil, el foco y el cierre previo a la navegación.
import { createMobileNavigationAnimation } from './animations/mobile-navigation.animation';

export function setupMobileNavigation(
	dialog: HTMLDialogElement,
	toolbar: HTMLElement,
	trigger: HTMLButtonElement,
	reducedMotion: MediaQueryList,
	onChange: () => void,
	signal: AbortSignal,
): (afterClose?: () => void) => void {
	const surface = dialog.querySelector<HTMLElement>('[data-mobile-navigation-surface]');
	if (!surface) return () => {};

	const desktop = matchMedia('(min-width: 64rem)');
	const scrollArea = surface.querySelector<HTMLElement>('[data-mobile-navigation-scroll]');
	const particles = surface.querySelector('ambient-particles');
	const animation = createMobileNavigationAnimation(surface);
	const wasPopoverOpen = typeof dialog.hidePopover === 'function' && dialog.matches(':popover-open');
	let closing = false;
	let nextAction: (() => void) | undefined;

	// El HTML permite abrir el panel sin JavaScript. Al inicializarlo, el diálogo pasa a ser modal.
	dialog.removeAttribute('popover');
	trigger.setAttribute('aria-expanded', 'false');

	function open(): void {
		if (desktop.matches || dialog.open) return;
		// La barra conserva su caja y pasa a formar parte del diálogo para compartir su foco modal.
		dialog.prepend(toolbar);
		dialog.showModal();
		if (scrollArea) scrollArea.scrollTop = 0;
		trigger.setAttribute('aria-expanded', 'true');
		trigger.setAttribute('aria-label', 'Cerrar menú');
		trigger.focus({ preventScroll: true });
		if (reducedMotion.matches) animation.progress(1, true).pause();
		else animation.play(0);
		onChange();
	}

	// Mantiene el fondo bloqueado hasta que el panel termina de salir.
	function finishClose(): void {
		if (toolbar.parentElement !== dialog) return;
		const action = nextAction;
		nextAction = undefined;
		closing = false;
		animation.pause(0, true);
		dialog.close();
		dialog.before(toolbar);
		trigger.setAttribute('aria-expanded', 'false');
		trigger.setAttribute('aria-label', 'Menú de navegación');
		if (!action && !desktop.matches) trigger.focus({ preventScroll: true });
		onChange();
		action?.();
	}

	function close(afterClose?: () => void): void {
		if (!dialog.open || closing) return;
		closing = true;
		nextAction = afterClose;
		if (reducedMotion.matches || animation.time() === 0) finishClose();
		else animation.reverse();
	}

	animation.eventCallback('onReverseComplete', finishClose);
	trigger.addEventListener('click', (event) => {
		event.preventDefault();
		if (dialog.open) close();
		else open();
	}, { signal });
	dialog.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		event.preventDefault();
		close();
	}, { signal });
	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		close();
	}, { signal });
	dialog.addEventListener('close', () => {
		if (!dialog.open) finishClose();
	}, { signal });

	// La actividad depende del ancho y mantiene sus fases entre aperturas y cierres.
	function syncViewport(): void {
		particles?.toggleAttribute('data-active', !desktop.matches);
		if (desktop.matches && dialog.open) finishClose();
	}

	desktop.addEventListener('change', syncViewport, { signal });
	reducedMotion.addEventListener('change', () => {
		if (!dialog.open || !reducedMotion.matches) return;
		if (closing) finishClose();
		else animation.progress(1, true).pause();
	}, { signal });
	signal.addEventListener('abort', () => {
		if (dialog.open) {
			dialog.close();
			dialog.before(toolbar);
		}
		animation.revert();
	}, { once: true });

	syncViewport();
	if (wasPopoverOpen) open();
	return close;
}
