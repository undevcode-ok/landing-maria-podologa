// Controla el ascenso, el desvanecimiento y la limpieza de una capa de partículas.
import { gsap } from 'gsap';

function createDrift(particle: HTMLElement, x: number, y: number, isHero: boolean): gsap.core.Timeline {
	const random = gsap.utils.random;
	const size = random(1, 4);
	const duration = random(13, 24);
	const rise = random(55, isHero ? 155 : 105);
	const drift = random(-16, 16);
	const opacity = random(.29, .72);
	const blur = random(.12, .92);
	const phase = random(.16, .84);

	gsap.set(particle, {
		left: `${x}%`,
		// Compensa el ascenso ya recorrido para mantener la distribución desde el primer cuadro.
		top: `calc(${y}% + ${rise * phase}px)`,
		width: size,
		height: size,
		filter: `blur(${blur}px)`,
		x: 0,
		y: 0,
		opacity: 0,
	});

	// Las fases desfasadas reparten los puntos y ocultan el reinicio de cada recorrido.
	return gsap.timeline({ repeat: -1, paused: true })
		.to(particle, { y: -rise, duration, ease: 'none' }, 0)
		.to(particle, { x: drift, duration, ease: 'sine.inOut' }, 0)
		.to(particle, { opacity, duration: duration * .28, ease: 'sine.out' }, 0)
		.to(particle, { opacity: 0, duration: duration * .43, ease: 'sine.inOut' }, duration * .57)
		.progress(phase);
}

export function createAmbientParticles(layer: HTMLElement) {
	const particles = Array.from(layer.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
	const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const isHero = layer.dataset.variant === 'hero';
	let active = false;
	let drifts: gsap.core.Timeline[] = [];
	let fade: gsap.core.Tween | undefined;

	const releaseDrifts = (): void => {
		drifts.forEach((drift) => drift.kill());
		drifts = [];
		gsap.set(particles, { clearProps: 'left,top,width,height,filter,opacity,transform' });
	};

	const sync = (): void => {
		fade?.kill();
		if (motion.matches) {
			gsap.set(layer, { opacity: 0 });
			releaseDrifts();
		} else if (active) {
			if (!drifts.length) {
				// Reparte los puntos en celdas y varía su posición dentro de cada una.
				const columns = isHero ? 12 : 6;
				const rows = Math.ceil(particles.length / columns);
				drifts = particles.map((particle, index) => {
					const x = (index % columns + gsap.utils.random(.1, .9)) / columns * 100;
					const y = (Math.floor(index / columns) + gsap.utils.random(.1, .9)) / rows * 100;
					return createDrift(particle, x, y, isHero);
				});
			}
			drifts.forEach((drift) => drift.play());
			fade = gsap.to(layer, { opacity: 1, duration: .55, ease: 'sine.out' });
		} else if (drifts.length) {
			// Al salir, solo se desvanece la capa. Los puntos dejan de moverse de inmediato.
			drifts.forEach((drift) => drift.pause());
			fade = gsap.to(layer, { opacity: 0, duration: .32, ease: 'sine.out', onComplete: releaseDrifts });
		}
	};

	motion.addEventListener('change', sync);

	return {
		setActive(next: boolean): void {
			if (active === next) return;
			active = next;
			sync();
		},
		destroy(): void {
			motion.removeEventListener('change', sync);
			fade?.kill();
			releaseDrifts();
			gsap.set(layer, { clearProps: 'opacity' });
		},
	};
}
