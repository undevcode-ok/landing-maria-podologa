// Anima la entrada de la sección y los cambios de caso cuando la preferencia lo permite.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function setupTestimonialsAnimation(
	section: HTMLElement,
	panel: HTMLElement,
	controls: readonly HTMLElement[],
	motion: MediaQueryList,
): (direction: number) => void {
	gsap.registerPlugin(ScrollTrigger);
	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		const intro = section.querySelectorAll('[data-testimonials-intro]');
		const entrance = gsap.timeline({
			scrollTrigger: { trigger: section, start: 'top 85%', once: true },
			defaults: { duration: .5, ease: 'power2.out', clearProps: 'opacity,transform' },
		});
		entrance.from(intro, { y: 12, opacity: 0, stagger: .09 })
			.from(panel, { y: 14, opacity: .25 }, '-=.32');
		if (controls.length) entrance.from(controls, { y: 8, opacity: .35, stagger: { amount: .2 } }, '-=.27');
	});

	let transition: gsap.core.Tween | undefined;
	motion.addEventListener('change', ({ matches }) => {
		if (matches) transition?.progress(1);
	});

	// En mobile, acompaña el sentido del gesto; en escritorio, conserva el fundido compartido.
	return (direction) => {
		if (motion.matches || (!direction && transition && transition.progress() < 1)) return;
		transition?.kill();

		transition = gsap.fromTo(panel, { '--treatment-opacity': .48, '--treatment-offset': `${direction * 12}px` }, {
			'--treatment-opacity': 1,
			'--treatment-offset': '0px',
			duration: .3,
			ease: 'power2.out',
			onComplete: () => {
				panel.style.removeProperty('--treatment-opacity');
				panel.style.removeProperty('--treatment-offset');
			},
		});
	};
}
