<script>
	import { Search, ArrowUpRight } from 'lucide-svelte';
	import Writing from '$lib/components/sections/Writing.svelte';
	import { PageHead } from '$lib/components/ui';
	import { posts, blogCategories, profile } from '$lib/data';
	import { reveal } from '$lib/utils';

	let selected = 'All';
	let query = '';

	// Only offer categories that actually have a post.
	const categories = blogCategories.filter(
		(category) => category === 'All' || posts.some((post) => post.category === category)
	);
	const hashnode = profile.socials.find((social) => social.id === 'blog');

	$: needle = query.trim().toLowerCase();
	$: filtered = posts.filter(
		(post) =>
			(selected === 'All' || post.category === selected) &&
			(!needle ||
				post.title.toLowerCase().includes(needle) ||
				post.excerpt.toLowerCase().includes(needle))
	);
</script>

<svelte:head>
	<title>Blog — Harshil HK</title>
	<meta
		name="description"
		content="Writing by Harshil HK on engineering, databases, fintech and building products."
	/>
</svelte:head>

<div class="page">
	<div class="shell">
		<PageHead label="Blog" lead="Short pieces on engineering, databases, payments and student life.">
			Notes from the <em class="accent">build.</em>
		</PageHead>

		<div class="tools" use:reveal>
			<label class="search">
				<Search size={16} />
				<span class="sr-only">Search articles</span>
				<input type="search" placeholder="Search articles" bind:value={query} />
			</label>

			<div class="filters" role="group" aria-label="Filter articles by category">
				{#each categories as category}
					<button
						type="button"
						class:active={selected === category}
						aria-pressed={selected === category}
						on:click={() => (selected = category)}
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		{#if filtered.length}
			<Writing posts={filtered} />
		{:else}
			<p class="empty">No articles match that. Try a different search or category.</p>
		{/if}

		{#if hashnode}
			<p class="more" use:reveal>
				<a class="link" href={hashnode.href} target="_blank" rel="noopener noreferrer">
					Read everything on Hashnode <ArrowUpRight size={16} />
				</a>
			</p>
		{/if}
	</div>
</div>

<style>
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.search {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		flex: 1 1 16rem;
		max-width: 24rem;
		height: 2.75rem;
		padding: 0 1.1rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		color: var(--muted);
		background: rgba(17, 17, 19, 0.5);
		transition: border-color 0.3s;
	}

	.search:focus-within {
		border-color: var(--ember);
	}

	.search input {
		flex: 1;
		min-width: 0;
		background: none;
		color: var(--fg);
		font-size: 0.93rem;
		outline: none;
	}

	.search input::placeholder {
		color: var(--faint);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filters button {
		height: 2.5rem;
		padding: 0 1.1rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		font-size: 0.9rem;
		color: var(--muted);
		background: rgba(17, 17, 19, 0.5);
		transition:
			color 0.3s,
			background-color 0.3s,
			border-color 0.3s;
	}

	.filters button:hover {
		color: var(--fg);
		border-color: var(--fg);
	}

	.filters button.active {
		color: #0b0b0c;
		background: var(--fg);
		border-color: var(--fg);
	}

	.empty {
		padding-block: 4rem;
		text-align: center;
		color: var(--muted);
	}

	.more {
		margin-top: 2.5rem;
	}
</style>
