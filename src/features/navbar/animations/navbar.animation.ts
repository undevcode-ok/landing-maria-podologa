// Anima la visibilidad de la barra sin cambiar el espacio del contenido.
import { gsap } from 'gsap';

export function animateNavbar(navbar: HTMLElement, visible: boolean, immediate: boolean): void {
	const properties = { autoAlpha: visible ? 1 : 0, yPercent: visible ? 0 : -100 };
	gsap.killTweensOf(navbar);

	if (immediate) {
		gsap.set(navbar, properties);
		return;
	}

	gsap.to(navbar, {
		...properties,
		duration: 0.35,
		ease: 'power2.out',
	});
}
