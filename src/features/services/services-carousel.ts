// Mantiene la selección, los controles y el desplazamiento del carrusel en sincronía.
import { animateServiceSelection } from './animations/services.animation';

export function setupServicesCarousel(): void {
	const section = document.querySelector<HTMLElement>('[data-services]');
	const viewport = section?.querySelector<HTMLElement>('[data-services-viewport]');
	const track = viewport?.querySelector<HTMLElement>('[data-services-track]');
	const controls = section?.querySelector<HTMLElement>('[data-services-controls]');
	const previous = controls?.querySelector<HTMLButtonElement>('[data-services-prev]');
	const next = controls?.querySelector<HTMLButtonElement>('[data-services-next]');
	if (!section || !viewport || !track || !controls || !previous || !next) return;

	const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-service-card]'));
	const buttons = Array.from(track.querySelectorAll<HTMLButtonElement>('[data-service-select]'));
	const firstCard = cards[0];
	if (!firstCard) return;

	// Conserva el origen de la fila aunque el usuario desplace el carrusel.
	const alignHeading = (): void => {
		const inset = firstCard.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft;
		section.style.setProperty('--services-heading-inset', `${inset}px`);
	};

	if (cards.length < 2 || buttons.length !== cards.length) {
		const resizeObserver = new ResizeObserver(alignHeading);
		resizeObserver.observe(viewport);
		resizeObserver.observe(track);
		alignHeading();
		return;
	}
	const particleLayers = cards.map((card) => card.querySelector('ambient-particles'));

	const mobile = window.matchMedia('(width < 48rem)');
	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const lastIndex = cards.length - 1;
	let selected = 0;
	let animation: ReturnType<typeof animateServiceSelection> | undefined;
	let scrollTimer: number | undefined;
	let scrollFrame = 0;
	let writtenScroll = viewport.scrollLeft;
	let followsSelection = true;
	let touching = false;
	let lastMousePosition: { x: number; y: number } | undefined;

	// Mide solo las tarjetas y sus separaciones para que los márgenes no activen las flechas.
	const updateOverflow = (): void => {
		const { paddingLeft, paddingRight } = getComputedStyle(track);
		const cardRowWidth = track.getBoundingClientRect().width - parseFloat(paddingLeft) - parseFloat(paddingRight);
		const overflowing = Math.round(cardRowWidth) > viewport.clientWidth;
		viewport.toggleAttribute('data-overflowing', overflowing);
		if (!overflowing && controls.contains(document.activeElement)) {
			buttons[selected]?.focus({ preventScroll: true });
		}
		controls.hidden = mobile.matches || !overflowing;
		alignHeading();
	};

	// Distribuye los destinos entre ambos extremos para distinguir también las tarjetas visibles en escritorio.
	const getStop = (index: number): number => {
		const card = cards[index];
		if (!card) return 0;

		const inset = cards[0]?.offsetLeft ?? 0;
		const slack = viewport.clientWidth - inset * 2 - card.offsetWidth;
		const offset = mobile.matches
			? card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2
			: card.offsetLeft - inset - slack * index / lastIndex;
		return Math.max(0, Math.min(offset, viewport.scrollWidth - viewport.clientWidth));
	};

	const writeScroll = (left: number): void => {
		viewport.scrollLeft = left;
		writtenScroll = viewport.scrollLeft;
	};

	const select = (index: number): void => {
		window.clearTimeout(scrollTimer);
		const initial = cards.map((card) => {
			const value = card.style.getPropertyValue('--service-activation');
			return value ? Number(value) : Number(card.dataset.selected === 'true');
		});
		animation?.kill();
		selected = index;
		followsSelection = !mobile.matches;

		cards.forEach((card, cardIndex) => {
			const active = cardIndex === selected;
			card.dataset.selected = String(active);
			particleLayers[cardIndex]?.toggleAttribute('data-active', active);
			if (motion.matches) card.style.removeProperty('--service-activation');
			else card.style.setProperty('--service-activation', String(initial[cardIndex]));
		});
		buttons.forEach((button, buttonIndex) => {
			const active = buttonIndex === selected;
			button.setAttribute('aria-pressed', String(active));
			button.tabIndex = active ? 0 : -1;
		});
		previous.setAttribute('aria-disabled', String(selected === 0));
		next.setAttribute('aria-disabled', String(selected === lastIndex));

		if (motion.matches) {
			if (followsSelection) writeScroll(getStop(selected));
			return;
		}

		const start = viewport.scrollLeft;
		animation = animateServiceSelection(cards, initial, selected, (progress) => {
			if (followsSelection && !mobile.matches) writeScroll(start + (getStop(selected) - start) * progress);
		});
	};

	const getNearestIndex = (): number => {
		let nearest = selected;
		let distance = Math.abs(viewport.scrollLeft - getStop(nearest));
		cards.forEach((_, index) => {
			const candidate = Math.abs(viewport.scrollLeft - getStop(index));
			if (candidate < distance) {
				nearest = index;
				distance = candidate;
			}
		});
		return nearest;
	};

	const settleScroll = (): void => {
		window.clearTimeout(scrollTimer);
		if (touching) return;
		scrollTimer = window.setTimeout(() => {
			const nearest = getNearestIndex();
			if (nearest !== selected || Math.abs(viewport.scrollLeft - getStop(nearest)) > 1) select(nearest);
		}, 140);
	};

	// La expansión puede generar eventos de entrada bajo un cursor inmóvil.
	// Selecciona a partir del movimiento real del mouse dentro del carrusel.
	viewport.addEventListener('pointermove', (event) => {
		if (mobile.matches || event.pointerType !== 'mouse') return;

		const { clientX, clientY, target } = event;
		if (lastMousePosition?.x === clientX && lastMousePosition.y === clientY) return;
		lastMousePosition = { x: clientX, y: clientY };

		if (!(target instanceof Element)) return;
		const card = target.closest<HTMLElement>('[data-service-card]');
		const index = card ? cards.indexOf(card) : -1;
		if (index >= 0 && index !== selected) select(index);
	});
	viewport.addEventListener('pointerleave', (event) => {
		if (event.pointerType === 'mouse') lastMousePosition = undefined;
	});

	const getKeyboardTarget = (key: string, index: number): number | undefined => {
		switch (key) {
			case 'ArrowLeft': return Math.max(0, index - 1);
			case 'ArrowRight': return Math.min(lastIndex, index + 1);
			case 'Home': return 0;
			case 'End': return lastIndex;
			default: return undefined;
		}
	};

	buttons.forEach((button, index) => {
		button.tabIndex = index === selected ? 0 : -1;
		button.addEventListener('click', () => select(index));
		button.addEventListener('keydown', (event) => {
			const target = getKeyboardTarget(event.key, index);
			if (target === undefined) return;
			event.preventDefault();
			select(target);
			buttons[target]?.focus({ preventScroll: true });
		});
	});

	// En mobile el foco queda en el carrusel y el teclado usa los mismos puntos que el gesto táctil.
	viewport.addEventListener('keydown', (event) => {
		if (!mobile.matches || event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey) return;
		const target = getKeyboardTarget(event.key, selected);
		if (target === undefined) return;
		event.preventDefault();
		viewport.scrollTo({ left: getStop(target), behavior: motion.matches ? 'auto' : 'smooth' });
	});

	previous.addEventListener('click', () => {
		if (selected > 0) select(selected - 1);
	});
	next.addEventListener('click', () => {
		if (selected < lastIndex) select(selected + 1);
	});

	// Durante un gesto solo se actualizan las dimensiones; el desplazamiento queda bajo control nativo.
	viewport.addEventListener('touchstart', () => {
		if (mobile.matches) return;
		touching = true;
		followsSelection = false;
		window.clearTimeout(scrollTimer);
	}, { passive: true });

	const finishTouch = (event: TouchEvent) => {
		if (mobile.matches) return;
		touching = event.touches.length > 0;
		settleScroll();
	};
	viewport.addEventListener('touchend', finishTouch, { passive: true });
	viewport.addEventListener('touchcancel', finishTouch, { passive: true });
	viewport.addEventListener('wheel', (event) => {
		if (mobile.matches || (!event.deltaX && !event.shiftKey)) return;
		followsSelection = false;
		settleScroll();
	}, { passive: true });
	viewport.addEventListener('scroll', () => {
		if (mobile.matches) {
			if (!scrollFrame) scrollFrame = requestAnimationFrame(() => {
				scrollFrame = 0;
				// El observador vuelve a centrar la selección cuando cambia el ancho.
				if (!mobile.matches || !mobileLayout || viewport.clientWidth !== viewportWidth) return;
				const nearest = getNearestIndex();
				if (nearest !== selected) select(nearest);
			});
			return;
		}
		if (Math.abs(viewport.scrollLeft - writtenScroll) < 1) return;
		followsSelection = false;
		settleScroll();
	}, { passive: true });

	motion.addEventListener('change', ({ matches }) => {
		if (matches) animation?.progress(1);
	});

	const updateInputMode = (): void => {
		const focused = document.activeElement;
		buttons.forEach((button) => { button.hidden = mobile.matches; });
		if (mobile.matches) {
			viewport.tabIndex = 0;
			if (buttons.some((button) => button === focused) || controls.contains(focused)) {
				viewport.focus({ preventScroll: true });
			}
		} else {
			viewport.removeAttribute('tabindex');
			if (focused === viewport) buttons[selected]?.focus({ preventScroll: true });
		}
	};

	// Conserva visible la selección cuando cambia la cantidad de tarjetas por pantalla.
	let viewportWidth = viewport.clientWidth;
	let mobileLayout = mobile.matches;
	const resizeObserver = new ResizeObserver(() => {
		if (mobileLayout !== mobile.matches) {
			mobileLayout = mobile.matches;
			touching = false;
			window.clearTimeout(scrollTimer);
			updateInputMode();
		}
		updateOverflow();
		if (viewportWidth === viewport.clientWidth) return;
		viewportWidth = viewport.clientWidth;
		if (touching) return;
		if (mobile.matches) writeScroll(getStop(selected));
		else select(selected);
	});
	resizeObserver.observe(viewport);
	resizeObserver.observe(track);

	updateInputMode();
	viewport.dataset.enhanced = '';
	updateOverflow();
}
