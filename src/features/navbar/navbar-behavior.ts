// Coordina la visibilidad, la interacción y el desplazamiento del Navbar.
import { animateNavbar } from './animations/navbar.animation';
import { setupMobileNavigation } from './mobile-navigation';
import { setupNavbarAnchors } from './navbar-anchors';

const TOP_THRESHOLD = 4;
const DIRECTION_THRESHOLD = 12;
const AUTO_HIDE_DELAY = 3000;
const ANCHOR_SETTLE_DELAY = 180;

export function setupNavbar(): void {
	const navbar = document.querySelector<HTMLElement>('[data-navbar]');
	const toolbar = navbar?.querySelector<HTMLElement>('[data-navbar-bar]');
	const menu = navbar?.querySelector<HTMLDialogElement>('[data-mobile-navigation]');
	const menuTrigger = navbar?.querySelector<HTMLButtonElement>('[data-mobile-navigation-trigger]');
	const brand = navbar?.querySelector<HTMLAnchorElement>('a');
	const focusEntry = document.querySelector<HTMLButtonElement>('[data-navbar-focus]');
	if (!navbar || !toolbar || !menu || !menuTrigger || !brand || !focusEntry) return;

	const scrollPosition = () => Math.max(0, window.scrollY);
	const pageStyle = document.documentElement.style;
	const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
	const controller = new AbortController();
	const { signal } = controller;
	let scrollTop = scrollPosition();
	let directionStart = scrollTop;
	let direction = 0;
	let headerHeight = navbar.offsetHeight;
	let visible = true;
	let hovering = false;
	let anchorPhase: 'idle' | 'scrolling' | 'holding' = 'idle';
	let idleTimer = 0;
	let anchorTimer = 0;
	let frame = 0;

	const isInteracting = (): boolean => hovering || navbar.contains(document.activeElement) || menu.open;

	const setVisible = (next: boolean, immediate = false): void => {
		if (visible === next && !immediate) return;
		visible = next;
		navbar.inert = !next;
		focusEntry.tabIndex = next ? -1 : 0;
		if (!next) hovering = false;
		animateNavbar(navbar, next, immediate || reducedMotion.matches);
	};

	function scheduleHide(): void {
		window.clearTimeout(idleTimer);
		if (scrollTop <= TOP_THRESHOLD || !visible || isInteracting() || anchorPhase === 'scrolling') return;
		idleTimer = window.setTimeout(() => {
			if (isInteracting() || anchorPhase === 'scrolling' || scrollPosition() <= TOP_THRESHOLD) return;
			anchorPhase = 'idle';
			directionStart = scrollPosition();
			direction = 0;
			setVisible(false);
		}, AUTO_HIDE_DELAY);
	}

	// Descarta el último delta del viaje antes de volver a procesar el scroll manual.
	const finishAnchorScroll = (): void => {
		if (anchorPhase !== 'scrolling') return;
		window.clearTimeout(anchorTimer);
		scrollTop = scrollPosition();
		directionStart = scrollTop;
		direction = 0;

		const atTop = scrollTop <= TOP_THRESHOLD;
		anchorPhase = atTop ? 'idle' : 'holding';
		navbar.toggleAttribute('data-navbar-glass', !atTop);
		scheduleHide();
	};

	// Respalda scrollend cuando no se emite, incluso si el ancla ya está alineada.
	function trackAnchorScroll(): void {
		window.clearTimeout(anchorTimer);
		anchorTimer = window.setTimeout(finishAnchorScroll, ANCHOR_SETTLE_DELAY);
	}

	const closeMenu = setupMobileNavigation(menu, toolbar, menuTrigger, reducedMotion, scheduleHide, signal);
	const { alignSectionHeadings, updateActiveLink } = setupNavbarAnchors(navbar, (target, link, event) => {
		if (menu.open && menu.contains(link)) {
			// Reanuda el ancla nativa con la página desbloqueada y el foco disponible.
			event.preventDefault();
			closeMenu(() => queueMicrotask(() => link.click()));
			return;
		}
		if (target.id === 'inicio' && scrollPosition() === 0 && anchorPhase !== 'scrolling') return;
		anchorPhase = 'scrolling';
		navbar.setAttribute('data-navbar-glass', '');
		setVisible(true);
		scheduleHide();
		trackAnchorScroll();
	}, signal);

	// Acumula distancia en una dirección antes de cambiar la visibilidad.
	const updateScroll = (): void => {
		frame = 0;
		const previous = scrollTop;
		scrollTop = scrollPosition();
		updateActiveLink(scrollTop, headerHeight);
		navbar.toggleAttribute('data-navbar-glass', anchorPhase === 'scrolling' || scrollTop > TOP_THRESHOLD);

		if (anchorPhase === 'scrolling') return;
		if (scrollTop <= TOP_THRESHOLD) {
			anchorPhase = 'idle';
			directionStart = scrollTop;
			direction = 0;
			setVisible(true);
			scheduleHide();
			return;
		}

		const movement = Math.sign(scrollTop - previous);
		if (movement === 0) return;
		if (movement !== direction) {
			direction = movement;
			directionStart = previous;
		}
		if (Math.abs(scrollTop - directionStart) < DIRECTION_THRESHOLD) return;

		if (direction < 0) {
			setVisible(true);
		} else {
			// Protege la espera al llegar aunque el usuario siga bajando.
			if (anchorPhase === 'holding') return;
			if (!isInteracting()) setVisible(false);
		}
		scheduleHide();
	};

	function queueScrollUpdate(): void {
		if (!frame) frame = requestAnimationFrame(updateScroll);
	}

	navbar.setAttribute('data-navbar-ready', '');
	const measureNavbar = (): void => {
		headerHeight = toolbar.offsetHeight;
		menu.style.setProperty('--mobile-navbar-height', `${headerHeight}px`);
		pageStyle.setProperty('--desktop-navbar-height', `${headerHeight}px`);
		alignSectionHeadings(headerHeight);
	};
	measureNavbar();
	const resizeObserver = new ResizeObserver(() => {
		measureNavbar();
		queueScrollUpdate();
	});
	resizeObserver.observe(toolbar);
	updateScroll();
	scheduleHide();

	window.addEventListener('scroll', () => {
		if (anchorPhase === 'scrolling') trackAnchorScroll();
		queueScrollUpdate();
	}, { passive: true, signal });
	document.addEventListener('scrollend', finishAnchorScroll, { signal });
	window.addEventListener('resize', queueScrollUpdate, { signal });

	navbar.addEventListener('pointerenter', (event) => {
		if (event.pointerType !== 'mouse' || !visible) return;
		hovering = true;
		scheduleHide();
	}, { signal });
	navbar.addEventListener('pointerleave', () => {
		hovering = false;
		scheduleHide();
	}, { signal });
	navbar.addEventListener('focusin', scheduleHide, { signal });
	navbar.addEventListener('focusout', () => queueMicrotask(scheduleHide), { signal });
	focusEntry.addEventListener('focus', () => {
		setVisible(true, true);
		brand.focus({ preventScroll: true });
	}, { signal });
	reducedMotion.addEventListener('change', () => setVisible(visible, true), { signal });

	document.addEventListener('astro:before-swap', () => {
		controller.abort();
		resizeObserver.disconnect();
		pageStyle.removeProperty('--desktop-navbar-height');
		cancelAnimationFrame(frame);
		window.clearTimeout(idleTimer);
		window.clearTimeout(anchorTimer);
		animateNavbar(navbar, true, true);
	}, { once: true, signal });
}
