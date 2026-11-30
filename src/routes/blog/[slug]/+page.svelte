<script>
	import { page } from '$app/stores';
	import { ArrowLeft, ArrowUpRight, Check, Link } from 'lucide-svelte';
	import { posts } from '$lib/data';
	import { copyToClipboard } from '$lib/utils';

	let copied = false;

	$: post = posts.find((p) => p.slug === $page.params.slug);

	// Minimal markdown: headings, list items and paragraphs. Rendered as text, never as HTML.
	$: blocks = (post?.content ?? '')
		.split('\n')
		.map((line) => line.trim())
		.filter(Boolean)
		.filter((line) => !line.startsWith('# '))
		.map((line) => {
			if (line.startsWith('## ')) return { type: 'h2', text: line.slice(3) };
			if (line.startsWith('- ')) return { type: 'li', text: line.slice(2) };
			return { type: 'p', text: line };
		});

	async function copyLink() {
		await copyToClipboard(window.location.href);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	{#if post}
		<title>{post.title} — Harshil HK</title>
		<meta name="description" content={post.excerpt} />
	{:else}
		<title>Article not found — Harshil HK</title>
	{/if}
</svelte:head>

<div class="page">
	<div class="shell narrow">
		<a class="back link" href="/blog"><ArrowLeft size={16} /> All writing</a>

		{#if post}
			<article>
				<header>
					<p class="eyebrow">{post.category} · {post.date} · {post.readTime}</p>
					<h1>{post.title}</h1>
					<p class="lead">{post.excerpt}</p>
				</header>

				<div class="content">
					{#each blocks as block}
						{#if block.type === 'h2'}
							<h2>{block.text}</h2>
						{:else if block.type === 'li'}
							<p class="item">{block.text}</p>
						{:else}
							<p>{block.text}</p>
						{/if}
					{/each}
				</div>

				<footer>
					{#if post.externalUrl}
						<a class="btn btn-primary" href={post.externalUrl} target="_blank" rel="noopener noreferrer">
							Read the full article <ArrowUpRight size={17} />
						</a>
					{/if}
					<button class="btn btn-ghost" type="button" on:click={copyLink}>
						{#if copied}
							<Check size={16} /> Link copied
						{:else}
							<Link size={16} /> Copy link
						{/if}
					</button>
				</footer>
			</article>
		{:else}
			<h1>Article not found</h1>
			<p class="lead">That article doesn't exist, or it has moved.</p>
		{/if}
	</div>
</div>

<style>
	.narrow {
		max-width: 780px;
	}

	.back {
		margin-bottom: 3rem;
		font-size: 0.93rem;
		color: var(--muted);
	}

	.eyebrow {
		margin-bottom: 1.5rem;
		color: var(--ember);
	}

	h1 {
		font-size: clamp(2.2rem, 6vw, 4rem);
		line-height: 1.02;
		letter-spacing: -0.04em;
		font-weight: 500;
	}

	.lead {
		margin-top: 1.5rem;
		font-size: clamp(1.1rem, 1.8vw, 1.3rem);
		line-height: 1.55;
		color: var(--muted);
	}

	.content {
		display: grid;
		gap: 1.1rem;
		margin-top: 3rem;
		padding-top: 2.5rem;
		border-top: 1px solid var(--line);
		font-size: 1.05rem;
		line-height: 1.75;
		color: var(--muted);
	}

	.content h2 {
		margin-top: 1.25rem;
		font-size: 1.5rem;
		line-height: 1.2;
		letter-spacing: -0.025em;
		font-weight: 500;
		color: var(--fg);
	}

	.item {
		padding-left: 1.25rem;
		border-left: 1px solid var(--ember);
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 3rem;
	}
</style>
