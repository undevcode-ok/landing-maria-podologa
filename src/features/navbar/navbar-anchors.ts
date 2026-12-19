// Sincroniza el enlace activo y detecta los desplazamientos iniciados por anclas.

function getAnchorTarget(link: HTMLAnchorElement): HTMLElement | null {
	const destination = new URL(link.href);
	if (!destination.hash || destination.origin !== location.origin ||
		destination.pathname !== location.pathname || destination.search !== location.search) return null;

	try {
		return document.getElementById(decodeURIComponent(destination.hash.slice(1)));
	} catch {
		return null;
	}
}

// Mide la posición en el flujo sin sumar las traslaciones de las animaciones de entrada.
function getLayoutTop(element: HTMLElement): number {
	let top = 0;
	let node: HTMLElement | null = element;
	while (node) {
		top += node.offsetTop;
		const parent: Element | null = node.offsetParent;
		node = parent instanceof HTMLElement ? parent : null;
	}
	return top;
}

// La caja de línea incluye espacio bajo los caracteres que la barra no necesita cubrir.
function getHeadingTextEnd(heading: HTMLElement, context: CanvasRenderingContext2D | null): number {
	const headingTop = heading.getBoundingClientRect().top;
	const range = document.createRange();
	const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
	let bottom = 0;
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		const content = node.textContent?.trim();
		if (!content || !node.parentElement) continue;
		range.selectNodeContents(node);
		let spaceBelow = 0;
		if (context) {
			const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(node.parentElement);
			context.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
			const { fontBoundingBoxDescent, actualBoundingBoxDescent } = context.measureText(content);
			if (Number.isFinite(fontBoundingBoxDescent)) spaceBelow = fontBoundingBoxDescent - actualBoundingBoxDescent;
		}
		bottom = Math.max(bottom, range.getBoundingClientRect().bottom - headingTop - spaceBelow);
	}
	return bottom;
}

export function setupNavbarAnchors(
	navbar: HTMLElement,
	onNavigate: (target: HTMLElement, link: HTMLAnchorElement, event: MouseEvent) => void,
	signal: AbortSignal,
) {
	const desktop = matchMedia('(min-width: 64rem)');
	const mobileNavigation = navbar.querySelector('[data-mobile-navigation]');
	const links = [...navbar.querySelectorAll<HTMLAnchorElement>('[data-navbar-link]')];
	const targets = links.map(getAnchorTarget);
	const desktopSections = new Set<HTMLElement>();
	const mobileSections = new Set<HTMLElement>();
	links.forEach((link, index) => {
		const target = targets[index];
		if (target) (mobileNavigation?.contains(link) ? mobileSections : desktopSections).add(target);
	});
	const home = document.getElementById('inicio');
	const headingAnchors = [...desktopSections].filter((section) => section.hasAttribute('data-navbar-heading-anchor'));
	let canvas: HTMLCanvasElement | undefined;

	if (home && !home.hasAttribute('tabindex')) home.tabIndex = -1;

	navbar.addEventListener('click', (event) => {
		const link = (event.target as Element).closest('a');
		if (!link || event.defaultPrevented || event.button !== 0 ||
			event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const target = getAnchorTarget(link);
		if (!target) return;
		// Permite que el ancla móvil entregue el foco a la sección al terminar el cierre.
		if (mobileNavigation?.contains(link) && !target.hasAttribute('tabindex')) target.tabIndex = -1;
		onNavigate(target, link, event);
	}, { signal });

	let active: HTMLElement | null = null;

	// Corrige el destino nativo de escritorio sin mover el encabezado ni cambiar el alto de la barra.
	const alignSectionHeadings = (headerHeight: number): void => {
		if (!desktop.matches) return;

		canvas ??= document.createElement('canvas');
		const context = canvas.getContext('2d');
		const positions = headingAnchors.flatMap((section) => {
			const heading = document.getElementById(section.getAttribute('aria-labelledby') ?? '');
			if (!heading) return [];
			const top = getLayoutTop(heading) - getLayoutTop(section);
			const textEnd = top + getHeadingTextEnd(heading, context);
			const scrollOffset = Math.max(0, Math.ceil(textEnd - headerHeight));
			const markerGap = parseFloat(getComputedStyle(heading, '::before').marginBlockEnd) || 0;
			const markerOffset = Math.min(markerGap, Math.max(0, scrollOffset - top + 1));
			return [{ section, scrollOffset, markerOffset }];
		});
		positions.forEach(({ section, scrollOffset, markerOffset }) => {
			section.style.setProperty('--navbar-anchor-margin', `${-scrollOffset}px`);
			section.style.setProperty('--navbar-anchor-marker-offset', `${markerOffset}px`);
		});
	};

	// Usa el borde inferior de la barra como línea de lectura.
	const updateActiveLink = (scrollTop: number, headerHeight: number): void => {
		let next = home;
		let closest = -Infinity;

		if (scrollTop > 4) {
			const sections = desktop.matches ? desktopSections : mobileSections;
			for (const section of sections) {
				const top = section.getBoundingClientRect().top;
				if (top <= headerHeight && top > closest) {
					next = section;
					closest = top;
				}
			}
		}

		if (next === active) return;
		active = next;
		links.forEach((link, index) => {
			if (active && targets[index] === active) link.setAttribute('aria-current', 'location');
			else link.removeAttribute('aria-current');
		});
	};

	return { alignSectionHeadings, updateActiveLink };
}
