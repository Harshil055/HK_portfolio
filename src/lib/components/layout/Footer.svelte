<script>
	import { ArrowUp } from 'lucide-svelte';
	import { profile } from '$lib/data';

	const links = [
		{ href: '/about', label: 'About' },
		{ href: '/experience', label: 'Experience' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/blog', label: 'Blog' },
		{ href: '/contact', label: 'Contact' }
	];

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer>
	<div class="shell">
		<div class="top">
			<a href="/" class="mark">{profile.name}</a>

			<nav aria-label="Footer">
				{#each links as link}
					<a class="link" href={link.href}>{link.label}</a>
				{/each}
			</nav>

			<nav aria-label="Social">
				{#each profile.socials as social}
					<a class="link" href={social.href} target="_blank" rel="noopener noreferrer">
						{social.label}
					</a>
				{/each}
			</nav>
		</div>

		<div class="bottom">
			<p>&copy; {new Date().getFullYear()} {profile.name} · {profile.location}</p>
			<button type="button" on:click={scrollToTop}>Back to top <ArrowUp size={14} /></button>
		</div>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--line);
		background: rgba(9, 9, 11, 0.72);
		backdrop-filter: blur(10px);
	}

	.top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto auto;
		gap: 2rem clamp(2rem, 6vw, 5rem);
		padding-block: clamp(2.5rem, 5vw, 4rem);
	}

	.mark {
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		font-weight: 500;
		letter-spacing: -0.04em;
	}

	nav {
		display: grid;
		gap: 0.6rem;
		justify-items: start;
		align-content: start;
		font-size: 0.95rem;
	}

	nav .link {
		color: var(--muted);
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem;
		padding-block: 1.5rem;
		border-top: 1px solid var(--line);
		font-size: 0.82rem;
		color: var(--faint);
	}

	button {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--muted);
		transition: color 0.3s;
	}

	button:hover {
		color: var(--fg);
	}

	@media (max-width: 720px) {
		.top {
			grid-template-columns: 1fr 1fr;
		}

		.mark {
			grid-column: 1 / -1;
		}
	}
</style>
