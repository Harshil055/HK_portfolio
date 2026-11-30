<script>
	import { Download } from 'lucide-svelte';
	import Journey from '$lib/components/sections/Journey.svelte';
	import Roadmap from '$lib/components/sections/Roadmap.svelte';
	import Recognition from '$lib/components/sections/Recognition.svelte';
	import ContactCTA from '$lib/components/sections/ContactCTA.svelte';
	import { PageHead, SectionHead } from '$lib/components/ui';
	import { profile, education, certifications } from '$lib/data';
	import { reveal } from '$lib/utils';
</script>

<svelte:head>
	<title>Experience — Harshil HK</title>
	<meta
		name="description"
		content="Experience of Harshil HK — cloud engineering at Bristlecone, four AI products shipped at EvoluneOS, and a gold medal at IndiaSkills 2024."
	/>
</svelte:head>

<div class="page">
	<div class="shell">
		<PageHead
			label="Experience"
			lead="Enterprise production systems on one side, products built from a blank repo on the other."
		>
			The road so <em class="accent">far.</em>
		</PageHead>

		<Roadmap />

		<div class="roles">
			<SectionHead index="01" label="In detail">
				Where the work <em class="accent">happened.</em>
			</SectionHead>
			<Journey detailed />
		</div>

		<div class="cv" use:reveal>
			<a class="btn btn-primary" href={profile.cv} download="Harshil_HK_CV.pdf">
				<Download size={16} /> Download CV
			</a>
		</div>
	</div>

	<section class="section">
		<div class="shell">
			<SectionHead index="02" label="Recognition">
				Tested under <em class="accent">pressure.</em>
			</SectionHead>
			<Recognition />
		</div>
	</section>

	<section class="section tight">
		<div class="shell">
			<SectionHead index="03" label="Education">
				The <em class="accent">foundation.</em>
			</SectionHead>

			<div class="row" use:reveal>
				<p class="eyebrow">{education.period}</p>
				<div>
					<h3>{education.degree}</h3>
					<p class="where">{education.school} <span>· {education.location}</span></p>
					<p class="detail">{education.detail}</p>
				</div>
			</div>
		</div>
	</section>

	<section class="section tight">
		<div class="shell">
			<SectionHead index="04" label="Certifications">
				Still <em class="accent">learning.</em>
			</SectionHead>

			<ul class="certs">
				{#each certifications as cert, i}
					<li use:reveal={i * 60}>
						<p class="eyebrow">{cert.year}</p>
						<div>
							<h3>{cert.name}</h3>
							<p class="where">{cert.issuer}</p>
						</div>
						<p class="skills">
							{#each cert.skills.slice(0, 3) as skill}
								<span class="chip">{skill}</span>
							{/each}
						</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</div>

<ContactCTA />

<style>
	.page {
		padding-bottom: 0;
	}

	.roles {
		margin-top: var(--section-pad);
	}

	.cv {
		margin-top: 2.5rem;
	}

	.tight {
		padding-top: 0;
	}

	.row,
	.certs li {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: 0.75rem 2rem;
		padding-block: 1.6rem;
		border-top: 1px solid var(--line);
	}

	.row,
	.certs li:last-child {
		border-bottom: 1px solid var(--line);
	}

	.certs li {
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr) auto;
		align-items: center;
	}

	.eyebrow {
		padding-top: 0.35rem;
	}

	h3 {
		font-size: clamp(1.15rem, 1.9vw, 1.45rem);
		line-height: 1.2;
		letter-spacing: -0.025em;
		font-weight: 500;
	}

	.where {
		margin-top: 0.35rem;
		color: var(--gold);
	}

	.where span {
		color: var(--faint);
	}

	.detail {
		margin-top: 0.5rem;
		color: var(--muted);
	}

	.skills {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.4rem;
		max-width: 24rem;
	}

	@media (max-width: 860px) {
		.row,
		.certs li {
			grid-template-columns: 1fr;
		}

		.skills {
			justify-content: flex-start;
		}

		.eyebrow {
			padding-top: 0;
		}
	}
</style>
