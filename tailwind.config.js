/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				ink: '#09090b',
				surface: '#111113',
				raised: '#18181b',
				line: 'rgba(255, 255, 255, 0.09)',
				fg: '#f2f1ed',
				muted: '#a3a29b',
				faint: '#6b6a64',
				ember: '#ff8a3d',
				gold: '#ffd08a'
			},
			fontFamily: {
				sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
				serif: ['"Instrument Serif"', 'Georgia', 'serif'],
				mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
			}
		}
	},
	plugins: []
};
