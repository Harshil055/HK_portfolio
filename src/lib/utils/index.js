export { reveal, tilt, countUp } from './animations.js';

export function copyToClipboard(text) {
	if (navigator.clipboard) {
		return navigator.clipboard.writeText(text);
	}
	// Fallback for older browsers
	const textarea = document.createElement('textarea');
	textarea.value = text;
	document.body.appendChild(textarea);
	textarea.select();
	document.execCommand('copy');
	document.body.removeChild(textarea);
	return Promise.resolve();
}
