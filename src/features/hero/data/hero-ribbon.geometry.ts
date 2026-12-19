// Calcula las dos caras y el borde de la cinta a partir del trazado aprobado.
export function getHeroRibbonPaths(turn = 0) {
	const angle = (turn % 1) * 2 * Math.PI;

	// Las dos frecuencias cierran el ciclo con la misma posición y velocidad.
	const wave = (phase: number): number =>
		Math.sin(angle + phase) - Math.sin(phase) +
		0.18 * (Math.sin(2 * angle + phase) - Math.sin(phase));
	const leftBend = 5 * wave(-0.65);
	const twistX = 5 * wave(0.2);
	const twistY = 3 * wave(-0.45);
	const rise = 5.5 * wave(0.4);
	const crest = 4 * wave(-0.9);
	const tail = 3 * wave(0.8);

	const point = (x: number, y: number): string => `${x.toFixed(2)} ${y.toFixed(2)}`;
	// Los controles vecinos acompañan a la torsión y conservan sus tangentes.
	const nearTwist = (x: number, y: number): string => point(x + twistX, y + twistY);
	const twist = nearTwist(218, 122);
	const leftControl = point(62, 115 + leftBend);
	const twistControl = nearTwist(161, 133);
	const rightEdge = `C${nearTwist(293, 107)} ${point(360, 37 + rise)} ${point(449, 37 + crest)} S${point(663, 25 + tail)} 779 22`;

	return {
		back: `M-36 46 C${point(59, 57 + leftBend)} ${nearTwist(177, 100)} ${twist} C${twistControl} ${leftControl} -36 79 Z`,
		front: `M${twist} ${rightEdge} L779 35 C${point(680, 48 + tail)} ${point(550, 45 + crest)} ${point(449, 65 + crest)} C${point(357, 102 + rise)} ${nearTwist(266, 148)} ${twist} Z`,
		edge: `M-36 79 C${leftControl} ${twistControl} ${twist} ${rightEdge}`,
	};
}
