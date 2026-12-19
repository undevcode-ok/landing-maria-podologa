// Mantiene una sola línea activa y sincroniza su estado con los botones del selector.
export function bindTransportLineFilter(
	frame: HTMLElement,
	onChange: (line: string | null) => void,
): () => void {
	const selector = frame.querySelector<HTMLElement>('[data-contact-line-filter]');
	const listeners = new AbortController();
	let activeLine: string | null = null;

	selector?.addEventListener('click', (event) => {
		const target = event.target;
		if (!(target instanceof Element)) return;
		const button = target.closest<HTMLButtonElement>('[data-contact-line]');
		const line = button?.dataset.contactLine;
		if (!line) return;

		activeLine = line === activeLine ? null : line;
		selector.querySelectorAll<HTMLButtonElement>('[data-contact-line]').forEach((option) => {
			option.setAttribute('aria-pressed', String(option.dataset.contactLine === activeLine));
		});
		onChange(activeLine);
	}, { signal: listeners.signal });

	return () => listeners.abort();
}
