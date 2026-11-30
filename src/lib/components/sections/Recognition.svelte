<script>
	import { achievements } from '$lib/data';
	import { reveal, tilt } from '$lib/utils';
</script>

<ul class="grid">
	{#each achievements as item, i}
		<li class:lead={item.highlight} use:reveal={i * 80}>
			<article class="card tilt" class:gold={item.highlight} use:tilt={{ max: item.highlight ? 4 : 7 }}>
				<p class="eyebrow">{item.year}</p>
				<h3>{item.title}</h3>
				<p class="detail">{item.description}</p>
				{#if item.highlight}
					<!-- A coin of light behind the gold medal card -->
					<span class="medal" aria-hidden="true"><i></i></span>
				{/if}
				<div class="glare"></div>
			</article>
		</li>
	{/each}
</ul>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	li {
		grid-column: span 2;
	}

	li.lead {
		grid-column: span 4;
	}

	article {
		height: 100%;
		padding: clamp(1.4rem, 2.6vw, 2rem);
		overflow: hidden;
	}

	article.gold {
		padding: clamp(1.75rem, 4vw, 3rem);
		border-color: rgba(255, 208, 138, 0.28);
		background:
			radial-gradient(70% 120% at 100% 0%, rgba(255, 138, 61, 0.16), transparent 60%),
			linear-gradient(180deg, rgba(28, 24, 20, 0.9), rgba(14, 14, 16, 0.9));
	}

	.eyebrow {
		color: var(--ember);
	}

	h3 {
		position: relative;
		z-index: 1;
		margin-top: 1rem;
		font-size: clamp(1.2rem, 1.9vw, 1.45rem);
		line-height: 1.2;
		letter-spacing: -0.025em;
		font-weight: 500;
	}

	.gold h3 {
		font-size: clamp(1.8rem, 4vw, 3rem);
		letter-spacing: -0.035em;
		line-height: 1.05;
	}

	.detail {
		position: relative;
		z-index: 1;
		margin-top: 0.7rem;
		max-width: 38rem;
		font-size: 0.95rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.gold .detail {
		font-size: 1.05rem;
	}

	/* 3D spinning medal */
	.medal {
		position: absolute;
		right: clamp(1.5rem, 6vw, 5rem);
		top: 50%;
		width: clamp(5.5rem, 13vw, 9.5rem);
		aspect-ratio: 1;
		translate: 0 -50%;
		perspective: 700px;
	}

	.medal i {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		background:
			radial-gradient(circle at 50% 50%, transparent 54%, rgba(255, 240, 210, 0.55) 55%, transparent 58%),
			conic-gradient(from 20deg, #ffe7b8, #b8701f, #ffd08a, #8a4a12, #ffe7b8, #c98426, #ffe7b8);
		box-shadow:
			inset 0 0 0 5px rgba(255, 236, 200, 0.35),
			0 0 70px -6px rgba(255, 138, 61, 0.6);
		animation: spin 9s linear infinite;
	}

	@keyframes spin {
		from {
			transform: rotateX(18deg) rotateY(0deg);
		}
		to {
			transform: rotateX(18deg) rotateY(360deg);
		}
	}

	@media (max-width: 720px) {
		li {
			grid-column: span 4;
		}

		.medal {
			opacity: 0.35;
			right: -1.5rem;
		}
	}
</style>
