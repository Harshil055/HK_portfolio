<script>
	import { metrics } from '$lib/data';
	import { reveal, countUp } from '$lib/utils';

	const format = new Intl.NumberFormat('en-US');
</script>

<section id="proof" class="proof">
	<div class="shell">
		<ul class="grid">
			{#each metrics as metric, i}
				<li use:reveal={i * 90}>
					<p class="value">
						<span use:countUp={{ value: metric.value }}>{format.format(metric.value)}</span
						>{#if metric.suffix}<span class="suffix">{metric.suffix}</span>{/if}
					</p>
					<p class="label">{metric.label}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.proof {
		padding-top: var(--section-pad);
		scroll-margin-top: 4rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-top: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
	}

	li {
		padding: clamp(1.5rem, 3vw, 2.5rem) clamp(1rem, 2vw, 2rem);
		border-left: 1px solid var(--line);
	}

	li:first-child {
		border-left: 0;
		padding-left: 0;
	}

	.value {
		font-size: clamp(2.6rem, 6vw, 4.75rem);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.05em;
		font-variant-numeric: tabular-nums;
	}

	.suffix {
		color: var(--ember);
	}

	.label {
		margin-top: 0.9rem;
		max-width: 16rem;
		font-size: 0.93rem;
		line-height: 1.45;
		color: var(--muted);
	}

	@media (max-width: 860px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		li:nth-child(odd) {
			border-left: 0;
			padding-left: 0;
		}

		li:nth-child(n + 3) {
			border-top: 1px solid var(--line);
		}
	}
</style>
