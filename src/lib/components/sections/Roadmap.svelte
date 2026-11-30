<script>
	// The journey as a road: a winding line that draws itself as you scroll, with one
	// milestone per bend and a single line of text each.
	import { onMount, tick } from 'svelte';
	import { roadmap } from '$lib/data';

	const count = roadmap.length;

	// The path is laid out in real pixels (measured on mount), so the stroke never distorts.
	let width = 160;
	let unit = 152;

	$: height = unit * count;
	$: stops = roadmap.map((stop, i) => ({
		...stop,
		side: i % 2 === 0 ? 'left' : 'right',
		x: width * (i % 2 === 0 ? 0.25 : 0.75),
		y: i * unit + unit / 2
	}));

	// Start top-centre, swing through every stop, finish bottom-centre.
	$: d = (() => {
		const mid = width / 2;
		const first = stops[0];
		let path = `M ${mid} 0 C ${mid} ${unit / 4}, ${first.x} ${unit / 4}, ${first.x} ${first.y}`;
		for (let i = 1; i < count; i++) {
			const a = stops[i - 1];
			const b = stops[i];
			path += ` C ${a.x} ${a.y + unit / 2}, ${b.x} ${b.y - unit / 2}, ${b.x} ${b.y}`;
		}
		const last = stops[count - 1];
		path += ` C ${last.x} ${last.y + unit / 4}, ${mid} ${height - unit / 4}, ${mid} ${height}`;
		return path;
	})();

	let root;
	let svg;
	let line;
	let total = 1;
	let progress = 0;
	let traveller = { x: 0, y: 0, visible: false };

	// How far along the road each stop sits (0–1), measured on the real path.
	let marks = roadmap.map((_, i) => (i + 0.5) / count);

	onMount(() => {
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		let frame = 0;

		function update() {
			frame = 0;
			const rect = root.getBoundingClientRect();
			// The road is drawn up to a line 70% of the way down the screen.
			const raw = (window.innerHeight * 0.7 - rect.top) / rect.height;
			progress = reduce ? 1 : Math.min(1, Math.max(0, raw));

			const point = line.getPointAtLength(progress * total);
			const box = svg.getBoundingClientRect();
			traveller = {
				x: box.left - rect.left + point.x,
				y: point.y,
				visible: !reduce && progress > 0.005 && progress < 0.995
			};
		}

		// Match the path to the rendered size, then find where each stop falls along it.
		async function layout() {
			const box = svg.getBoundingClientRect();
			width = box.width;
			unit = box.height / count;
			await tick();
			total = line.getTotalLength();
			marks = stops.map((stop) => {
				let best = 0;
				let bestDistance = Infinity;
				for (let s = 0; s <= 500; s++) {
					const point = line.getPointAtLength((s / 500) * total);
					const distance = Math.hypot(point.x - stop.x, point.y - stop.y);
					if (distance < bestDistance) {
						bestDistance = distance;
						best = s / 500;
					}
				}
				return best;
			});
			update();
		}

		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};

		layout();
		document.fonts?.ready.then(layout);
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', layout);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', layout);
		};
	});
</script>

<div class="roadmap" bind:this={root}>
	<svg bind:this={svg} viewBox="0 0 {width} {height}" preserveAspectRatio="none" aria-hidden="true">
		<defs>
			<linearGradient id="road-gradient" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#ffd08a" />
				<stop offset="1" stop-color="#ff5a1f" />
			</linearGradient>
		</defs>
		<path class="track" {d} />
		<path
			class="drawn"
			bind:this={line}
			{d}
			style="stroke-dasharray: {total}; stroke-dashoffset: {total * (1 - progress)}"
		/>
	</svg>

	<span
		class="traveller"
		class:visible={traveller.visible}
		style="transform: translate({traveller.x}px, {traveller.y}px)"
		aria-hidden="true"
	></span>

	<ol>
		{#each stops as stop, i}
			<li class={stop.side} class:reached={progress >= marks[i] - 0.01} class:now={stop.now}>
				<span class="dot" aria-hidden="true"></span>
				<div class="text">
					<p class="when eyebrow">
						{stop.when}{#if stop.tag}<span class="tag">{stop.tag}</span>{/if}
					</p>
					<h3>{stop.title}</h3>
					<p class="line">{stop.line}</p>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.roadmap {
		--road: 160px;
		position: relative;
	}

	svg {
		position: absolute;
		top: 0;
		left: calc(50% - var(--road) / 2);
		width: var(--road);
		height: 100%;
		overflow: visible;
	}

	path {
		fill: none;
		stroke-linecap: round;
	}

	.track {
		stroke: rgba(255, 255, 255, 0.13);
		stroke-width: 2;
		stroke-dasharray: 2 9;
	}

	.drawn {
		stroke: url(#road-gradient);
		stroke-width: 2.5;
		filter: drop-shadow(0 0 8px rgba(255, 138, 61, 0.7));
	}

	/* The glowing point at the head of the line */
	.traveller {
		position: absolute;
		top: -7px;
		left: -7px;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: #fff1d6;
		box-shadow:
			0 0 0 5px rgba(255, 138, 61, 0.22),
			0 0 26px 6px rgba(255, 138, 61, 0.85);
		opacity: 0;
		transition: opacity 0.4s;
		pointer-events: none;
		z-index: 2;
	}

	.traveller.visible {
		opacity: 1;
	}

	ol {
		display: grid;
		grid-auto-rows: 1fr;
	}

	li {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) var(--road) minmax(0, 1fr);
		align-items: center;
		min-height: 9.5rem;
	}

	.text {
		padding-block: 1rem;
		opacity: 0.32;
		transform: translateY(10px);
		transition:
			opacity 0.8s var(--ease),
			transform 0.8s var(--ease);
	}

	.reached .text {
		opacity: 1;
		transform: none;
	}

	.left .text {
		grid-column: 1;
		text-align: right;
		padding-right: 1.25rem;
	}

	.right .text {
		grid-column: 3;
		padding-left: 1.25rem;
	}

	/* Milestone marker on the road */
	.dot {
		position: absolute;
		top: 50%;
		width: 15px;
		height: 15px;
		margin: -7.5px 0 0 -7.5px;
		border-radius: 50%;
		background: var(--ink);
		border: 2px solid rgba(255, 255, 255, 0.28);
		z-index: 1;
		transition:
			border-color 0.6s,
			background-color 0.6s,
			box-shadow 0.6s,
			transform 0.6s var(--ease);
	}

	.left .dot {
		left: calc(50% - var(--road) / 4);
	}

	.right .dot {
		left: calc(50% + var(--road) / 4);
	}

	.reached .dot {
		border-color: var(--gold);
		background: var(--ember);
		box-shadow: 0 0 0 5px rgba(255, 138, 61, 0.16);
		transform: scale(1.1);
	}

	.now.reached .dot {
		animation: beacon 2.2s ease-out infinite;
	}

	@keyframes beacon {
		from {
			box-shadow: 0 0 0 0 rgba(255, 138, 61, 0.6);
		}
		to {
			box-shadow: 0 0 0 16px rgba(255, 138, 61, 0);
		}
	}

	.when {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		color: var(--ember);
	}

	.left .when {
		justify-content: flex-end;
	}

	.tag {
		padding: 0.18rem 0.5rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		font-size: 0.62rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	h3 {
		margin-top: 0.55rem;
		font-size: clamp(1.2rem, 2.1vw, 1.6rem);
		line-height: 1.15;
		letter-spacing: -0.028em;
		font-weight: 500;
	}

	.line {
		margin-top: 0.4rem;
		font-size: 0.98rem;
		line-height: 1.5;
		color: var(--muted);
	}

	.left .line {
		margin-left: auto;
	}

	.line {
		max-width: 26rem;
	}

	/* Narrow screens: road on the left, every milestone to its right */
	@media (max-width: 760px) {
		.roadmap {
			--road: 56px;
		}

		svg {
			left: 0;
		}

		li {
			grid-template-columns: var(--road) minmax(0, 1fr);
			min-height: 8.5rem;
		}

		.left .text,
		.right .text {
			grid-column: 2;
			text-align: left;
			padding: 1rem 0 1rem 1rem;
		}

		.left .when {
			justify-content: flex-start;
		}

		.left .line {
			margin-left: 0;
		}

		.left .dot {
			left: calc(var(--road) / 4);
		}

		.right .dot {
			left: calc(var(--road) * 3 / 4);
		}
	}
</style>
