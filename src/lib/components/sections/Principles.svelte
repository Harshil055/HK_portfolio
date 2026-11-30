<script>
	import { principles } from '$lib/data';
	import { reveal } from '$lib/utils';
</script>

<ol class="principles">
	{#each principles as principle, i}
		<li use:reveal={i * 110}>
			<span class="eyebrow">{String(i + 1).padStart(2, '0')}</span>
			<h3>{principle.title}</h3>
			<p>{principle.body}</p>
		</li>
	{/each}
</ol>

<style>
	.principles {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.5rem, 3vw, 3rem);
	}

	li {
		padding-top: 1.5rem;
		border-top: 1px solid var(--line-strong);
	}

	.eyebrow {
		color: var(--ember);
	}

	h3 {
		margin-top: 1.25rem;
		font-size: clamp(1.3rem, 2vw, 1.6rem);
		line-height: 1.15;
		letter-spacing: -0.025em;
		font-weight: 500;
	}

	p {
		margin-top: 0.9rem;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--muted);
	}

	@media (max-width: 860px) {
		.principles {
			grid-template-columns: 1fr;
		}
	}
</style>
