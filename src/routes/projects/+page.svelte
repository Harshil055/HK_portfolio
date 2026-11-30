<script>
	import { ArrowUpRight } from 'lucide-svelte';
	import ContactCTA from '$lib/components/sections/ContactCTA.svelte';
	import { PageHead, SectionHead, WorkCard } from '$lib/components/ui';
	import { projects, projectCategories } from '$lib/data';
	import { reveal } from '$lib/utils';

	let selected = 'All';

	$: filtered = selected === 'All' ? projects : projects.filter((p) => p.category === selected);
	const countFor = (category) =>
		category === 'All' ? projects.length : projects.filter((p) => p.category === category).length;
</script>

<svelte:head>
	<title>Projects — Harshil HK</title>
	<meta
		name="description"
		content="Projects by Harshil HK — Flasqo, Evolune OS, SpendVeto, VocalFace and other AI products, backend systems and developer tools."
	/>
</svelte:head>

<div class="page">
	<div class="shell">
		<PageHead
			label="Projects"
			lead="AI products, backend systems and developer tools — each one taken past the demo and into real use."
		>
			Products built to be <em class="accent">used.</em>
		</PageHead>

		<div class="filters" role="group" aria-label="Filter projects by category" use:reveal>
			{#each projectCategories as category}
				<button
					type="button"
					class:active={selected === category}
					aria-pressed={selected === category}
					on:click={() => (selected = category)}
				>
					{category} <span>{countFor(category)}</span>
				</button>
			{/each}
		</div>

		<div class="grid">
			{#each filtered as project, i (project.slug)}
				<div class:wide={project.flagship}>
					<WorkCard {project} index={i + 1} delay={Math.min(i, 3) * 80} />
				</div>
			{/each}
		</div>
	</div>

	<section class="section">
		<div class="shell">
			<SectionHead index="+" label="Practice">
				Problem solving, <em class="accent">daily.</em>
			</SectionHead>

			<a
				class="leetcode card"
				href="https://leetcode.com/u/HHK363_05/"
				target="_blank"
				rel="noopener noreferrer"
				use:reveal
			>
				<img
					src="https://leetcard.jacoblin.cool/HHK363_05?theme=dark&font=Nunito&ext=heatmap"
					alt="LeetCode statistics and activity heatmap for HHK363_05"
					loading="lazy"
				/>
				<span class="link">View LeetCode profile <ArrowUpRight size={16} /></span>
			</a>
		</div>
	</section>
</div>

<ContactCTA />

<style>
	.page {
		padding-bottom: 0;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 2rem;
	}

	.filters button {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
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

	.filters button span {
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		opacity: 0.6;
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

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.wide {
		grid-column: 1 / -1;
	}

	.leetcode {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.5rem;
		padding: clamp(1.25rem, 3vw, 2.5rem);
	}

	.leetcode img {
		max-width: 100%;
		border-radius: 12px;
	}

	@media (max-width: 860px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
