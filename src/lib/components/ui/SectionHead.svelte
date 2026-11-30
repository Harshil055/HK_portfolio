<script>
	import { ArrowUpRight } from 'lucide-svelte';
	import { reveal } from '$lib/utils';

	export let index = '';
	export let label = '';
	export let href = '';
	export let cta = '';
</script>

<header class="head" use:reveal>
	<p class="eyebrow">
		{#if index}<span class="num">{index}</span><span class="rule"></span>{/if}{label}
	</p>
	<div class="row">
		<h2><slot /></h2>
		{#if href}
			<a class="link" {href}>{cta} <ArrowUpRight size={16} /></a>
		{/if}
	</div>
</header>

<style>
	.head {
		margin-bottom: clamp(2.25rem, 5vw, 4rem);
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1.25rem;
	}

	.num {
		color: var(--ember);
	}

	.rule {
		width: 2.5rem;
		height: 1px;
		background: var(--line-strong);
	}

	.row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
		flex-wrap: wrap;
	}

	h2 {
		font-size: clamp(2rem, 4.6vw, 3.6rem);
		line-height: 1.02;
		letter-spacing: -0.035em;
		font-weight: 500;
		max-width: 18ch;
	}

	.link {
		font-size: 0.95rem;
		margin-bottom: 0.5rem;
	}
</style>
