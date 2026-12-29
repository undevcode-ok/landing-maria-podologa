// @ts-check
// Configura la compilación de Astro y la integración de Tailwind CSS.
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://espaciopodologico.com.ar',
	vite: {
		plugins: [tailwindcss()],
	},
});
