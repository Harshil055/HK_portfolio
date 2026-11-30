<script>
	import { ArrowUpRight } from 'lucide-svelte';
	import { posts as allPosts } from '$lib/data';
	import { reveal } from '$lib/utils';

	export let posts = allPosts;
</script>

<ul class="writing">
	{#each posts as post, i (post.slug)}
		<li use:reveal={Math.min(i, 5) * 80}>
			<a
				href={post.externalUrl || `/blog/${post.slug}`}
				target={post.externalUrl ? '_blank' : undefined}
				rel={post.externalUrl ? 'noopener noreferrer' : undefined}
			>
				<p class="eyebrow when">{post.date}</p>
				<div>
					<h3>{post.title}</h3>
					<p class="excerpt">{post.excerpt}</p>
				</div>
				<p class="chip">{post.category}</p>
				<span class="arrow"><ArrowUpRight size={20} /></span>
			</a>
		</li>
	{/each}
</ul>

<style>
	li {
		border-top: 1px solid var(--line);
	}

	li:last-child {
		border-bottom: 1px solid var(--line);
	}

	a {
		display: grid;
		grid-template-columns: 7rem minmax(0, 1fr) auto auto;
		align-items: center;
		gap: 1rem 2rem;
		padding: clamp(1.25rem, 2.6vw, 2rem) 0;
		transition: padding 0.5s var(--ease);
	}

	a:hover {
		padding-inline: 1rem;
	}

	h3 {
		font-size: clamp(1.2rem, 2.1vw, 1.6rem);
		line-height: 1.2;
		letter-spacing: -0.025em;
		font-weight: 500;
		transition: color 0.3s;
	}

	a:hover h3 {
		color: var(--gold);
	}

	.excerpt {
		margin-top: 0.4rem;
		max-width: 46rem;
		font-size: 0.94rem;
		line-height: 1.55;
		color: var(--muted);
	}

	.arrow {
		color: var(--faint);
		transition:
			color 0.3s,
			transform 0.5s var(--ease);
	}

	a:hover .arrow {
		color: var(--ember);
		transform: translate(4px, -4px);
	}

	@media (max-width: 720px) {
		a {
			grid-template-columns: minmax(0, 1fr) auto;
		}

		.when {
			grid-column: 1 / -1;
		}

		.chip {
			display: none;
		}
	}
</style>
