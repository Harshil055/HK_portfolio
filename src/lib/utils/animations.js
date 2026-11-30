// Svelte actions that drive the site's motion. All of them are no-ops when the
// visitor prefers reduced motion or the device has no fine pointer.

const prefersReducedMotion = () =>
	typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

let revealObserver;

function getRevealObserver() {
	if (!revealObserver) {
		revealObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add('is-in');
					revealObserver.unobserve(entry.target);
				}
			},
			{ threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
		);
	}
	return revealObserver;
}

/** Fade + rise an element in the first time it scrolls into view. `delay` is in ms. */
export function reveal(node, delay = 0) {
	if (typeof IntersectionObserver === 'undefined') return {};
	node.setAttribute('data-reveal', '');
	if (delay) node.style.setProperty('--d', `${delay}ms`);
	const observer = getRevealObserver();
	observer.observe(node);
	return {
		destroy() {
			observer.unobserve(node);
		}
	};
}

/** Tilt an element in 3D toward the pointer. Pair with the `.tilt` class and a `.glare` child. */
export function tilt(node, { max = 6 } = {}) {
	if (
		typeof matchMedia === 'undefined' ||
		!matchMedia('(hover: hover) and (pointer: fine)').matches ||
		prefersReducedMotion()
	) {
		return {};
	}

	let frame = 0;
	let last;

	function apply() {
		frame = 0;
		const rect = node.getBoundingClientRect();
		const px = (last.clientX - rect.left) / rect.width;
		const py = (last.clientY - rect.top) / rect.height;
		node.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
		node.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
		node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
		node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
	}

	function onMove(event) {
		last = event;
		node.classList.add('is-tilting');
		if (!frame) frame = requestAnimationFrame(apply);
	}

	function onLeave() {
		if (frame) cancelAnimationFrame(frame);
		frame = 0;
		node.classList.remove('is-tilting');
		node.style.setProperty('--rx', '0deg');
		node.style.setProperty('--ry', '0deg');
	}

	node.addEventListener('pointermove', onMove);
	node.addEventListener('pointerleave', onLeave);

	return {
		destroy() {
			if (frame) cancelAnimationFrame(frame);
			node.removeEventListener('pointermove', onMove);
			node.removeEventListener('pointerleave', onLeave);
		}
	};
}

/** Count from 0 up to `value` when the element scrolls into view. */
export function countUp(node, { value, duration = 1700 } = {}) {
	const format = new Intl.NumberFormat('en-US');
	if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
		node.textContent = format.format(value);
		return {};
	}

	let frame = 0;
	node.textContent = '0';

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			const start = performance.now();
			const tick = (now) => {
				const progress = Math.min(1, (now - start) / duration);
				const eased = 1 - Math.pow(1 - progress, 4);
				node.textContent = format.format(Math.round(value * eased));
				if (progress < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		},
		{ threshold: 0.4 }
	);
	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
			if (frame) cancelAnimationFrame(frame);
		}
	};
}
