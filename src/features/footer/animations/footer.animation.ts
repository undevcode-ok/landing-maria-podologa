// Anima los bloques, el monograma y las ondas según la preferencia de movimiento.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function animateFooter(): void {
	const footer = document.querySelector<HTMLElement>('[data-footer]');
	if (!footer) return;

	const year = footer.querySelector('[data-footer-year]');
	if (year) year.textContent = String(new Date().getFullYear());

	const blocks = footer.querySelectorAll('[data-footer-block]');
	const monogram = footer.querySelector('[data-footer-monogram]');
	const waves = footer.querySelector('[data-footer-waves]');
	if (!blocks.length || !monogram || !waves) return;

	gsap.registerPlugin(ScrollTrigger);
	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		// Escalona los bloques visibles juntos y espera a los demás cuando están apilados.
		ScrollTrigger.batch(blocks, {
			start: 'clamp(top 88%)',
			once: true,
			onEnter: (enteredBlocks) => {
				const visibleBlocks = enteredBlocks.filter((block) => block.getClientRects().length > 0);
				if (!visibleBlocks.length) return;
				gsap.from(visibleBlocks, {
					opacity: .65, y: 12, stagger: .09, duration: .55, ease: 'power2.out',
					clearProps: 'opacity,transform',
				});
			},
		});

		gsap.from(monogram, {
			opacity: .35, y: 24, duration: .85, ease: 'power2.out',
			clearProps: 'opacity,transform', immediateRender: false,
			scrollTrigger: { trigger: footer, start: 'clamp(top 91%)', once: true },
		});

		gsap.to(waves, {
			y: -10, duration: 2.4, repeat: 1, yoyo: true, ease: 'sine.inOut',
			scrollTrigger: { trigger: footer, start: 'clamp(top 95%)', once: true },
		});
	});
}
