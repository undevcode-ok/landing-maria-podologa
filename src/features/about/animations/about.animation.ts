// Vincula el descenso del monograma al scroll y escalona la entrada de la presentación.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function animateAbout(): void {
	const section = document.querySelector<HTMLElement>('[data-about]');
	const stage = section?.querySelector<HTMLElement>('[data-about-stage]');
	const monogram = section?.querySelector<SVGSVGElement>('[data-about-monogram]');
	const panel = section?.querySelector<HTMLElement>('[data-about-panel]');
	const card = section?.querySelector<HTMLElement>('[data-about-card]');
	const avatar = section?.querySelector<HTMLElement>('[data-about-avatar]');
	if (!stage || !monogram || !panel || !card || !avatar) return;

	gsap.registerPlugin(ScrollTrigger);

	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		// Inicia el descenso antes de la sección y completa el apoyo al llegar al ancla.
		gsap.timeline({
			defaults: { ease: 'none' },
			scrollTrigger: {
				trigger: stage,
				start: 'top bottom',
				end: 'clamp(top 12%)',
				scrub: .22,
				invalidateOnRefresh: true,
			},
		})
			.fromTo(monogram, { y: () => -Math.min(22, monogram.clientWidth * .085) }, { y: 0 }, 0)
			.fromTo(panel, { y: 9 }, { y: 0 }, 0);

		gsap.timeline({
			defaults: { ease: 'power2.out' },
			scrollTrigger: { trigger: card, start: 'clamp(top 90%)', once: true },
		})
			.from(card, { opacity: .35, y: 20, duration: .68, clearProps: 'opacity,transform' })
			.from(avatar, { opacity: .4, y: 9, duration: .55, clearProps: 'opacity,transform' }, .12);
	});
}
