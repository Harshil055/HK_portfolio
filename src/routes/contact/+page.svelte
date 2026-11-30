<script>
	import { ArrowUpRight, Check, Copy, Send } from 'lucide-svelte';
	import { PageHead, SocialIcon } from '$lib/components/ui';
	import { profile } from '$lib/data';
	import { reveal, copyToClipboard } from '$lib/utils';

	let copied = false;
	let form = { name: '', subject: '', message: '' };
	let errors = {};

	async function copyEmail() {
		await copyToClipboard(profile.email);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}

	// There is no backend behind this site, so the form composes an email in the
	// visitor's own mail app rather than pretending to send one.
	function compose() {
		errors = {};
		if (!form.name.trim()) errors.name = 'Please add your name.';
		if (!form.message.trim()) errors.message = 'Please write a message.';
		if (Object.keys(errors).length) return;

		const subject = form.subject.trim() || `Hello from ${form.name.trim()}`;
		const body = `${form.message.trim()}\n\n— ${form.name.trim()}`;
		window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	}
</script>

<svelte:head>
	<title>Contact — Harshil HK</title>
	<meta name="description" content="Get in touch with Harshil HK — email, LinkedIn and GitHub." />
</svelte:head>

<div class="page">
	<div class="shell">
		<PageHead
			label="Contact"
			lead="Building something, hiring, or want a second opinion on an architecture? I read everything."
		>
			Have something worth <em class="accent">shipping?</em>
		</PageHead>

		<div class="grid">
			<div class="direct" use:reveal>
				<p class="eyebrow">Email</p>
				<a class="email" href="mailto:{profile.email}">{profile.email}</a>
				<button class="btn btn-ghost" type="button" on:click={copyEmail}>
					{#if copied}
						<Check size={16} /> Copied
					{:else}
						<Copy size={16} /> Copy email
					{/if}
				</button>

				<p class="eyebrow elsewhere">Elsewhere</p>
				<ul class="socials">
					{#each profile.socials as social}
						<li>
							<a href={social.href} target="_blank" rel="noopener noreferrer">
								<span class="icon"><SocialIcon id={social.id} size={18} /></span>
								<span class="name">{social.label}</span>
								<span class="handle">{social.handle}</span>
								<ArrowUpRight size={17} />
							</a>
						</li>
					{/each}
				</ul>

				<p class="based"><span></span>Based in {profile.location} · open to conversations</p>
			</div>

			<form class="card" on:submit|preventDefault={compose} novalidate use:reveal={120}>
				<h2>Write a message</h2>

				<label>
					<span>Name</span>
					<input
						type="text"
						autocomplete="name"
						bind:value={form.name}
						aria-invalid={!!errors.name}
						placeholder="Your name"
					/>
					{#if errors.name}<em>{errors.name}</em>{/if}
				</label>

				<label>
					<span>Subject</span>
					<input type="text" bind:value={form.subject} placeholder="What's it about?" />
				</label>

				<label>
					<span>Message</span>
					<textarea
						rows="6"
						bind:value={form.message}
						aria-invalid={!!errors.message}
						placeholder="Tell me what you're working on"
					></textarea>
					{#if errors.message}<em>{errors.message}</em>{/if}
				</label>

				<button class="btn btn-primary" type="submit"><Send size={16} /> Open in your mail app</button>
				<p class="note">This opens a ready-to-send draft in your email client.</p>
			</form>
		</div>
	</div>
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
	}

	.email {
		display: block;
		margin: 0.9rem 0 1.4rem;
		font-size: clamp(1.3rem, 2.8vw, 2rem);
		letter-spacing: -0.025em;
		overflow-wrap: anywhere;
		transition: color 0.3s;
	}

	.email:hover {
		color: var(--gold);
	}

	.elsewhere {
		margin-top: 3rem;
		margin-bottom: 0.5rem;
	}

	.socials li {
		border-bottom: 1px solid var(--line);
	}

	.socials a {
		display: grid;
		grid-template-columns: auto auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0.9rem;
		padding-block: 1.1rem;
		color: var(--muted);
		transition:
			color 0.3s,
			padding 0.5s var(--ease);
	}

	.socials a:hover {
		color: var(--gold);
		padding-inline: 0.6rem;
	}

	.socials .icon {
		display: grid;
		color: var(--ember);
	}

	.socials .name {
		color: var(--fg);
	}

	.socials .handle {
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.78rem;
		color: var(--faint);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.based {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-top: 2rem;
		font-size: 0.9rem;
		color: var(--muted);
	}

	.based span {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #8ee6a8;
		box-shadow: 0 0 12px 1px rgba(142, 230, 168, 0.6);
	}

	form {
		display: grid;
		gap: 1.25rem;
		padding: clamp(1.5rem, 3.5vw, 2.5rem);
	}

	h2 {
		font-size: 1.4rem;
		letter-spacing: -0.025em;
		font-weight: 500;
	}

	label {
		display: grid;
		gap: 0.5rem;
	}

	label span {
		font-size: 0.85rem;
		color: var(--muted);
	}

	input,
	textarea {
		width: 100%;
		padding: 0.85rem 1rem;
		border: 1px solid var(--line-strong);
		border-radius: 12px;
		background: rgba(9, 9, 11, 0.7);
		color: var(--fg);
		font-size: 0.97rem;
		resize: vertical;
		transition: border-color 0.3s;
	}

	input::placeholder,
	textarea::placeholder {
		color: var(--faint);
	}

	input:focus,
	textarea:focus {
		outline: none;
		border-color: var(--ember);
	}

	input[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border-color: #ff7a7a;
	}

	label em {
		font-style: normal;
		font-size: 0.84rem;
		color: #ff9a9a;
	}

	form .btn {
		justify-self: start;
	}

	.note {
		font-size: 0.82rem;
		color: var(--faint);
	}

	@media (max-width: 860px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
