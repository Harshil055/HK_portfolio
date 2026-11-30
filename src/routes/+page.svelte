<script>
	import Hero from '$lib/components/sections/Hero.svelte';
	import Metrics from '$lib/components/sections/Metrics.svelte';
	import Principles from '$lib/components/sections/Principles.svelte';
	import Roadmap from '$lib/components/sections/Roadmap.svelte';
	import Recognition from '$lib/components/sections/Recognition.svelte';
	import Writing from '$lib/components/sections/Writing.svelte';
	import ContactCTA from '$lib/components/sections/ContactCTA.svelte';
	import { SectionHead, WorkCard } from '$lib/components/ui';
	import { projects, posts, stack } from '$lib/data';

	const flagship = projects.find((p) => p.flagship);
	const featured = projects.filter((p) => p.featured && !p.flagship).slice(0, 3);
	const marquee = stack.flatMap((group) => group.items);
</script>

<svelte:head>
	<title>Harshil HK — Software Engineer</title>
	<meta
		name="description"
		content="Harshil HK is a software engineer in Bengaluru who takes AI-powered products from zero to production. Builder of Flasqo. Gold Medalist, IndiaSkills 2024."
	/>
</svelte:head>

<Hero />

<!-- Stack marquee -->
<div class="marquee" aria-hidden="true">
	<div class="track">
		{#each [0, 1] as _}
			<ul>
				{#each marquee as item}
					<li>{item}</li>
				{/each}
			</ul>
		{/each}
	</div>
</div>

<Metrics />

<section class="section">
	<div class="shell">
		<SectionHead index="01" label="Selected work" href="/projects" cta="All projects">
			Products built to be <em class="accent">used.</em>
		</SectionHead>

		<div class="work">
			{#if flagship}
				<div class="wide"><WorkCard project={flagship} index={1} /></div>
			{/if}
			{#each featured as project, i}
				<WorkCard {project} index={i + 2} delay={i * 110} />
			{/each}
		</div>
	</div>
</section>

<section class="section">
	<div class="shell">
		<SectionHead index="02" label="Approach" href="/about" cta="More about me">
			How I <em class="accent">build.</em>
		</SectionHead>
		<Principles />
	</div>
</section>

<section class="section">
	<div class="shell">
		<SectionHead index="03" label="Journey" href="/experience" cta="Full experience">
			The road so <em class="accent">far.</em>
		</SectionHead>
		<Roadmap />
	</div>
</section>

<section class="section">
	<div class="shell">
		<SectionHead index="04" label="Recognition">
			Tested under <em class="accent">pressure.</em>
		</SectionHead>
		<Recognition />
	</div>
</section>

<section class="section">
	<div class="shell">
		<SectionHead index="05" label="Writing" href="/blog" cta="All writing">
			Notes from the <em class="accent">build.</em>
		</SectionHead>
		<Writing posts={posts.slice(0, 3)} />
	</div>
</section>

<ContactCTA />

<style>
	.work {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: 1rem;
	}

	.wide {
		grid-column: 1 / -1;
	}

	.marquee {
		overflow: hidden;
		padding-block: 1.1rem;
		border-block: 1px solid var(--line);
		background: rgba(9, 9, 11, 0.55);
		backdrop-filter: blur(6px);
		mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
		-webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
	}

	.track {
		display: flex;
		width: max-content;
		animation: slide 48s linear infinite;
	}

	.marquee:hover .track {
		animation-play-state: paused;
	}

	.track ul {
		display: flex;
		flex: none;
	}

	.track li {
		display: flex;
		align-items: center;
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.8rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
		white-space: nowrap;
	}

	.track li::after {
		content: '';
		width: 4px;
		height: 4px;
		margin-inline: 1.75rem;
		border-radius: 50%;
		background: var(--ember);
		opacity: 0.7;
	}

	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}
</style>
