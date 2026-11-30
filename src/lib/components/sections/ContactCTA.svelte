<script>
	import { ArrowUpRight, Check, Copy } from 'lucide-svelte';
	import { profile } from '$lib/data';
	import { reveal, copyToClipboard } from '$lib/utils';

	let copied = false;

	async function copyEmail() {
		await copyToClipboard(profile.email);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<section class="section cta">
	<div class="shell">
		<p class="eyebrow" use:reveal>Contact</p>
		<h2 use:reveal={80}>
			Have something<br />worth <em class="accent">shipping?</em>
		</h2>

		<div class="row" use:reveal={160}>
			<a class="email" href="mailto:{profile.email}">
				{profile.email}
				<ArrowUpRight size={26} />
			</a>
			<button class="btn btn-ghost" type="button" on:click={copyEmail}>
				{#if copied}
					<Check size={16} /> Copied
				{:else}
					<Copy size={16} /> Copy email
				{/if}
			</button>
		</div>
	</div>
</section>

<style>
	/* Sits tight under the section before it: no top padding of its own, and a negative
	   margin that cancels that section's bottom padding, leaving a 2rem breath. */
	.cta {
		padding-top: 0;
		margin-top: calc(2rem - var(--section-pad));
		padding-bottom: clamp(3rem, 6vw, 5rem);
	}

	.eyebrow {
		margin-bottom: 1.5rem;
	}

	h2 {
		font-size: clamp(2.6rem, 8vw, 6.75rem);
		line-height: 0.96;
		letter-spacing: -0.045em;
		font-weight: 500;
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem 2rem;
		margin-top: clamp(2rem, 5vw, 3.5rem);
	}

	.email {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-size: clamp(1.15rem, 3vw, 2rem);
		letter-spacing: -0.02em;
		padding-bottom: 0.3rem;
		border-bottom: 1px solid var(--line-strong);
		overflow-wrap: anywhere;
		transition:
			color 0.3s,
			border-color 0.3s;
	}

	.email:hover {
		color: var(--gold);
		border-color: var(--gold);
	}

	.email :global(svg) {
		flex: none;
		transition: transform 0.5s var(--ease);
	}

	.email:hover :global(svg) {
		transform: translate(4px, -4px);
	}
</style>
