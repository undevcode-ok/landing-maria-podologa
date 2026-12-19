// Coordina la entrada del Hero y activa la cinta cuando se admite movimiento.
import { gsap } from 'gsap';
import { animateHeroRibbon } from './hero-ribbon.animation';

export function animateHero(): void {
	const hero = document.querySelector<HTMLElement>('#inicio');
	if (!hero) return;

	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		const select = gsap.utils.selector(hero);
		const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });

		timeline
			.from(select('[data-hero-enter]'), {
				opacity: 0.45, y: 16, duration: 0.65, stagger: 0.075, clearProps: 'opacity,transform',
			}, 0.12)
			.from(select('[data-hero-photo]'), {
				opacity: 0.2, scale: 1.025, duration: 1.05, clearProps: 'opacity,transform',
			}, 0);

		return animateHeroRibbon(hero);
	});
}
