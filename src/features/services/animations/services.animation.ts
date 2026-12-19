// Interpola las dimensiones y los colores antes de sincronizar el desplazamiento.
import { gsap } from 'gsap';

export function animateServiceSelection(
	cards: readonly HTMLElement[],
	initial: readonly number[],
	selected: number,
	onUpdate: (progress: number) => void,
): gsap.core.Tween {
	const state = { progress: 0 };

	return gsap.to(state, {
		progress: 1,
		duration: 0.5,
		ease: 'power2.out',
		onUpdate: () => {
			cards.forEach((card, index) => {
				const value = gsap.utils.interpolate(initial[index] ?? 0, Number(index === selected), state.progress);
				card.style.setProperty('--service-activation', String(value));
			});
			onUpdate(state.progress);
		},
		onComplete: () => {
			cards.forEach((card) => card.style.removeProperty('--service-activation'));
		},
	});
}
