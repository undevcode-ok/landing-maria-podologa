// Deforma la cinta mientras el Hero está dentro del viewport.
import { gsap } from 'gsap';
import { getHeroRibbonPaths } from '../data/hero-ribbon.geometry';

export function animateHeroRibbon(hero: HTMLElement): (() => void) | undefined {
	const back = hero.querySelector<SVGPathElement>('#hero-silk-back');
	const front = hero.querySelector<SVGPathElement>('#hero-silk-front');
	const edge = hero.querySelector<SVGPathElement>('#hero-silk-edge');
	if (!back || !front || !edge) return;

	const progress = { turn: 0 };
	const render = (turn: number): void => {
		const paths = getHeroRibbonPaths(turn);
		back.setAttribute('d', paths.back);
		front.setAttribute('d', paths.front);
		edge.setAttribute('d', paths.edge);
	};

	const tween = gsap.to(progress, {
		turn: 1,
		duration: 15,
		ease: 'none',
		repeat: -1,
		paused: true,
		onUpdate: () => render(progress.turn),
	});

	// Pausa el reloj, de modo que el movimiento retome la misma fase al volver.
	const observer = new IntersectionObserver(([entry]) => tween.paused(!entry?.isIntersecting));
	observer.observe(hero);

	return () => {
		observer.disconnect();
		tween.kill();
		render(0);
	};
}
