<script>
	import { MapPin, Briefcase, GraduationCap } from 'lucide-svelte';
	import Principles from '$lib/components/sections/Principles.svelte';
	import Recognition from '$lib/components/sections/Recognition.svelte';
	import ContactCTA from '$lib/components/sections/ContactCTA.svelte';
	import { PageHead, SectionHead } from '$lib/components/ui';
	import { profile, stack, education } from '$lib/data';
	import { reveal, tilt } from '$lib/utils';
</script>

<svelte:head>
	<title>About — Harshil HK</title>
	<meta
		name="description"
		content="About Harshil HK — a software engineer in Bengaluru who owns products end to end, from architecture to production."
	/>
</svelte:head>

<div class="page">
	<div class="shell">
		<PageHead label="About">
			I like owning the <em class="accent">whole problem.</em>
		</PageHead>

		<div class="intro">
			<div use:reveal>
				<figure class="photo tilt" use:tilt={{ max: 7 }}>
					<img src={profile.photo} alt="Harshil HK at IIT Madras" loading="lazy" />
					<div class="glare"></div>
				</figure>
			</div>

			<div class="story" use:reveal={120}>
				<p class="big">
					I'm a software engineer in Bengaluru. I care about what gets built, how it's architected,
					and how it behaves once real people depend on it.
				</p>
				<p>
					At EvoluneOS I built and shipped four AI products from scratch — StyleSenseAI, Cal
					Coach, DarkPearl and Flasqo. Flasqo, an AI-driven API testing platform, has run 9,000+
					tests for 15+ beta teams.
				</p>
				<p>
					Since August 2025 I've also been a Cloud & Application Engineer at Bristlecone,
					maintaining the AWS Lambda functions behind production shipment tracking. The products
					continue alongside it.
				</p>
				<p>
					Along the way: a state gold medal at IndiaSkills 2024, a national final in New Delhi, and
					several hackathon wins.
				</p>

				<ul class="facts">
					<li><MapPin size={16} /> {profile.location}</li>
					<li><Briefcase size={16} /> {profile.now.title}, {profile.now.company}</li>
					<li><GraduationCap size={16} /> {education.degree} · {education.detail}</li>
				</ul>
			</div>
		</div>
	</div>

	<section class="section">
		<div class="shell">
			<SectionHead index="01" label="Approach">
				How I <em class="accent">build.</em>
			</SectionHead>
			<Principles />
		</div>
	</section>

	<section class="section tight">
		<div class="shell">
			<SectionHead index="02" label="Stack">
				Tools I reach <em class="accent">for.</em>
			</SectionHead>

			<dl class="stack">
				{#each stack as group, i}
					<div use:reveal={i * 60}>
						<dt class="eyebrow">{group.group}</dt>
						<dd>
							{#each group.items as item}
								<span class="chip">{item}</span>
							{/each}
						</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="section tight">
		<div class="shell">
			<SectionHead index="03" label="Recognition">
				Tested under <em class="accent">pressure.</em>
			</SectionHead>
			<Recognition />
		</div>
	</section>
</div>

<ContactCTA />

<style>
	.page {
		padding-bottom: 0;
	}

	.intro {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
	}

	.photo {
		position: relative;
		border-radius: 24px;
		overflow: hidden;
		border: 1px solid var(--line-strong);
		box-shadow: 0 50px 90px -50px rgba(255, 138, 61, 0.45);
	}

	.photo img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 5;
		object-fit: cover;
		filter: saturate(0.92) contrast(1.04);
	}

	.story {
		display: grid;
		gap: 1.25rem;
		font-size: 1.05rem;
		line-height: 1.7;
		color: var(--muted);
	}

	.story .big {
		font-size: clamp(1.4rem, 2.5vw, 1.95rem);
		line-height: 1.3;
		letter-spacing: -0.025em;
		color: var(--fg);
	}

	.facts {
		display: grid;
		gap: 0.7rem;
		margin-top: 1rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		font-size: 0.95rem;
		color: var(--fg);
	}

	.facts li {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}

	.facts :global(svg) {
		flex: none;
		color: var(--ember);
	}

	.tight {
		padding-top: 0;
	}

	.stack > div {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: 0.75rem 2rem;
		padding-block: 1.4rem;
		border-top: 1px solid var(--line);
	}

	.stack > div:last-child {
		border-bottom: 1px solid var(--line);
	}

	.stack dt {
		padding-top: 0.45rem;
	}

	.stack dd {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.stack .chip {
		font-size: 0.8rem;
		color: var(--fg);
	}

	@media (max-width: 860px) {
		.intro {
			grid-template-columns: 1fr;
		}

		.photo {
			max-width: 26rem;
		}

		.stack > div {
			grid-template-columns: 1fr;
		}
	}
</style>
