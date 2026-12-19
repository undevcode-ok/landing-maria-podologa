// Desliza el panel y escalona los enlaces dentro del mismo recorrido de apertura.
import { gsap } from 'gsap';

export function createMobileNavigationAnimation(surface: HTMLElement): gsap.core.Timeline {
	const links = surface.querySelectorAll('[data-navbar-link]');

	return gsap.timeline({ paused: true }).fromTo(surface, { xPercent: 100 }, {
		xPercent: 0, duration: 0.4, ease: 'power2.inOut',
	}).fromTo(links, { y: 10, autoAlpha: 0 }, {
		y: 0, autoAlpha: 1, duration: 0.18, stagger: { amount: 0.14 }, ease: 'power2.out',
	}, 0.08);
}
