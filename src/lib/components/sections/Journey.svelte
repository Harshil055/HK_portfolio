<script>
	import { experiences } from '$lib/data';
	import { reveal } from '$lib/utils';

	/** Show bullet highlights and the stack for each role. */
	export let detailed = false;
</script>

<ol class="journey">
	{#each experiences as role, i}
		<li use:reveal={i * 90}>
			<p class="when eyebrow">{role.duration}</p>
			<div class="what">
				<h3>{role.title}</h3>
				<p class="where">{role.company} <span>· {role.location}</span></p>
				<p class="summary">{role.summary}</p>

				{#if detailed}
					<ul class="highlights">
						{#each role.highlights as highlight}
							<li>{highlight}</li>
						{/each}
					</ul>
					<ul class="tech">
						{#each role.technologies as tech}
							<li class="chip">{tech}</li>
						{/each}
					</ul>
				{/if}
			</div>
		</li>
	{/each}
</ol>

<style>
	.journey > li {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: 1rem 2rem;
		padding-block: clamp(1.5rem, 3vw, 2.25rem);
		border-top: 1px solid var(--line);
		transition:
			opacity 1s var(--ease),
			transform 1s var(--ease),
			border-color 0.4s;
	}

	.journey > li:last-child {
		border-bottom: 1px solid var(--line);
	}

	.journey > li:hover {
		border-top-color: var(--ember);
	}

	.when {
		padding-top: 0.5rem;
	}

	h3 {
		font-size: clamp(1.3rem, 2.3vw, 1.75rem);
		line-height: 1.15;
		letter-spacing: -0.028em;
		font-weight: 500;
	}

	.where {
		margin-top: 0.4rem;
		color: var(--gold);
	}

	.where span {
		color: var(--faint);
	}

	.summary {
		margin-top: 0.75rem;
		max-width: 44rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.highlights {
		display: grid;
		gap: 0.7rem;
		margin-top: 1.25rem;
		max-width: 46rem;
	}

	.highlights li {
		position: relative;
		padding-left: 1.4rem;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.highlights li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.72em;
		width: 0.7rem;
		height: 1px;
		background: var(--ember);
	}

	.tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 1.4rem;
	}

	@media (max-width: 720px) {
		.journey > li {
			grid-template-columns: 1fr;
		}

		.when {
			padding-top: 0;
		}
	}
</style>
