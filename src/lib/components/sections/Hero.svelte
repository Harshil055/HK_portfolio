<script>
	import { ArrowDown, ArrowUpRight, Download } from 'lucide-svelte';
	import { profile } from '$lib/data';
	import { SocialIcon } from '$lib/components/ui';

	const facts = [
		{ label: 'Now', value: `${profile.now.title}, ${profile.now.company}` },
		{ label: 'Building', value: 'Flasqo, Evolune OS, SpendVeto, VocalFace' },
		{ label: 'Recognised', value: 'Gold Medal, IndiaSkills 2024' }
	];
</script>

<section class="hero">
	<div class="shell inner">
		<p class="eyebrow intro" style="--i: 0">
			<span class="dot"></span>{profile.name} · {profile.role} · {profile.location}
		</p>

		<h1>
			<span class="line"><span style="--i: 1">I take products</span></span>
			<span class="line"><span style="--i: 2">from zero to</span></span>
			<span class="line"><span style="--i: 3"><em class="accent">production.</em></span></span>
		</h1>

		<p class="lead intro" style="--i: 5">
			I design, build and run AI-powered software end to end. Four products shipped, 9,000+ automated
			tests run on Flasqo, and a state gold medal at IndiaSkills 2024.
		</p>

		<div class="actions intro" style="--i: 6">
			<a class="btn btn-primary" href="/projects">See the work <ArrowUpRight size={17} /></a>
			<a class="btn btn-ghost" href={profile.cv} download="Harshil_HK_CV.pdf">
				<Download size={16} /> Download CV
			</a>
			<div class="socials">
				{#each profile.socials as social}
					<a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
						<SocialIcon id={social.id} size={19} />
					</a>
				{/each}
			</div>
		</div>
	</div>

	<div class="shell">
		<dl class="facts intro" style="--i: 8">
			{#each facts as fact}
				<div>
					<dt class="eyebrow">{fact.label}</dt>
					<dd>{fact.value}</dd>
				</div>
			{/each}
			<a class="scroll" href="#proof" aria-label="Scroll to content"><ArrowDown size={18} /></a>
		</dl>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		min-height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding-top: clamp(7rem, 16vh, 10rem);
		padding-bottom: clamp(1.5rem, 4vh, 2.5rem);
	}

	.inner {
		margin-block: auto;
		padding-bottom: 2rem;
	}

	.eyebrow.intro {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
	}

	.dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--ember);
		box-shadow: 0 0 14px 2px rgba(255, 138, 61, 0.7);
		flex: none;
	}

	h1 {
		font-size: clamp(2.9rem, 8.4vw, 7.25rem);
		line-height: 0.94;
		letter-spacing: -0.045em;
		font-weight: 500;
		perspective: 900px;
	}

	.line {
		display: block;
		overflow: hidden;
		padding-bottom: 0.14em;
		margin-bottom: -0.14em;
	}

	/* Each line swings up out of its own mask */
	.line > span {
		display: block;
		transform-origin: 0 100%;
		transform: translateY(112%) rotateX(-55deg);
		animation: rise 1.25s var(--ease) forwards;
		animation-delay: calc(var(--i) * 95ms + 120ms);
	}

	@keyframes rise {
		to {
			transform: none;
		}
	}

	.intro {
		opacity: 0;
		transform: translateY(18px);
		animation: appear 1.1s var(--ease) forwards;
		animation-delay: calc(var(--i) * 95ms + 120ms);
	}

	@keyframes appear {
		to {
			opacity: 1;
			transform: none;
		}
	}

	.lead {
		margin-top: clamp(1.5rem, 3vw, 2.25rem);
		max-width: 33rem;
		font-size: clamp(1.05rem, 1.45vw, 1.22rem);
		line-height: 1.55;
		color: var(--muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.8rem;
		margin-top: clamp(1.75rem, 3.5vw, 2.5rem);
	}

	.socials {
		display: flex;
		gap: 0.25rem;
		margin-left: 0.5rem;
	}

	.socials a {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		color: var(--muted);
		transition:
			color 0.3s,
			transform 0.4s var(--ease);
	}

	.socials a:hover {
		color: var(--gold);
		transform: translateY(-3px);
	}

	.facts {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
		align-items: end;
		gap: 1.5rem 2.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}

	.facts dt {
		margin-bottom: 0.5rem;
	}

	.facts dd {
		font-size: 0.97rem;
		line-height: 1.4;
	}

	.scroll {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--line-strong);
		border-radius: 50%;
		color: var(--muted);
		transition:
			color 0.3s,
			border-color 0.3s;
	}

	.scroll:hover {
		color: var(--fg);
		border-color: var(--fg);
	}

	.scroll :global(svg) {
		animation: nudge 2.4s ease-in-out infinite;
	}

	@keyframes nudge {
		50% {
			transform: translateY(4px);
		}
	}

	@media (max-width: 720px) {
		.facts {
			grid-template-columns: 1fr;
			gap: 1rem;
		}

		.scroll {
			display: none;
		}

		.socials {
			margin-left: 0;
			width: 100%;
		}
	}
</style>
