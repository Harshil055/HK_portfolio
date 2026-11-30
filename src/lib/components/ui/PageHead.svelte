<script>
	import { reveal } from '$lib/utils';

	export let label = '';
	export let lead = '';
</script>

<header class="page-head">
	<p class="eyebrow" use:reveal>{label}</p>
	<h1 use:reveal={80}><slot /></h1>
	{#if lead}
		<p class="lead" use:reveal={160}>{lead}</p>
	{/if}
</header>

<style>
	.page-head {
		margin-bottom: clamp(3rem, 7vw, 5.5rem);
	}

	.eyebrow {
		margin-bottom: 1.5rem;
	}

	h1 {
		font-size: clamp(2.6rem, 7vw, 5.5rem);
		line-height: 0.98;
		letter-spacing: -0.04em;
		font-weight: 500;
		max-width: 16ch;
	}

	.lead {
		margin-top: 1.75rem;
		max-width: 56ch;
		font-size: clamp(1.05rem, 1.5vw, 1.25rem);
		line-height: 1.55;
		color: var(--muted);
	}
</style>
