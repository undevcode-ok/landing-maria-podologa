// Revela el encabezado y el mapa, y anima la tarjeta al entrar en pantalla.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function animateContact(): void {
	const section = document.querySelector<HTMLElement>('[data-contact]');
	const heading = section?.querySelector<HTMLElement>('[data-contact-heading]');
	const mapFrame = section?.querySelector<HTMLElement>('[data-contact-map-frame]');
	const map = mapFrame?.querySelector<HTMLElement>('[data-contact-map]');
	const card = section?.querySelector<HTMLElement>('[data-contact-card]');
	if (!heading || !mapFrame || !map || !card) return;

	gsap.registerPlugin(ScrollTrigger);
	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		gsap.from(heading, {
			opacity: .5, y: 14, duration: .55, ease: 'power2.out', clearProps: 'opacity,transform',
			scrollTrigger: { trigger: heading, start: 'clamp(top 90%)', once: true },
		});

		gsap.timeline({ scrollTrigger: { trigger: mapFrame, start: 'clamp(top 88%)', once: true } })
			.fromTo(map, {
				clipPath: 'inset(10% 4% 10% 4% round 2rem)', opacity: .45,
			}, {
				clipPath: 'inset(0% 0% 0% 0% round 2rem)', opacity: 1,
				duration: .75, ease: 'power2.out', clearProps: 'clipPath,opacity',
				immediateRender: false,
			});

		// En pantallas chicas la tarjeta aparece más tarde, al alcanzar su propia posición.
		gsap.from(card, {
			opacity: .42, y: 16, duration: .65, delay: .1, ease: 'power2.out', clearProps: 'opacity,transform',
			scrollTrigger: { trigger: card, start: 'clamp(top 89%)', once: true },
		});
	});
}
