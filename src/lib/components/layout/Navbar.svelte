<script>
	import { onMount, tick } from 'svelte';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import { ArrowUpRight } from 'lucide-svelte';
	import { profile } from '$lib/data';
	import { SocialIcon } from '$lib/components/ui';

	const links = [
		{ href: '/about', label: 'About' },
		{ href: '/experience', label: 'Experience' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/blog', label: 'Blog' }
	];
	const menuLinks = [{ href: '/', label: 'Home' }, ...links, { href: '/contact', label: 'Contact' }];

	let items = [];
	let scrolled = false;
	let hidden = false;
	let progress = 0;
	let open = false;
	let lastY = 0;
	let frame = 0;

	// The highlight that glides between links.
	let glider = { left: 0, width: 0, visible: false };

	$: path = $page.url.pathname;
	$: isActive = (href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));
	$: activeIndex = links.findIndex((link) => path === link.href || path.startsWith(`${link.href}/`));

	function moveTo(index) {
		const item = items[index];
		if (!item) {
			glider = { ...glider, visible: false };
			return;
		}
		glider = { left: item.offsetLeft, width: item.offsetWidth, visible: true };
	}

	const restGlider = () => moveTo(activeIndex);

	function measure() {
		frame = 0;
		const y = window.scrollY;
		const max = document.documentElement.scrollHeight - window.innerHeight;
		scrolled = y > 24;
		progress = max > 0 ? Math.min(1, y / max) : 0;
		// Step aside while reading down the page, come back on the way up.
		if (Math.abs(y - lastY) > 6) {
			hidden = !open && y > lastY && y > 320;
			lastY = y;
		}
	}

	function onScroll() {
		if (!frame) frame = requestAnimationFrame(measure);
	}

	function onKeydown(event) {
		if (event.key === 'Escape') open = false;
	}

	$: if (typeof document !== 'undefined') {
		document.documentElement.style.overflow = open ? 'hidden' : '';
	}

	afterNavigate(async () => {
		open = false;
		hidden = false;
		await tick();
		restGlider();
		measure();
	});

	onMount(() => {
		measure();
		restGlider();
		// Link widths change once the web font arrives.
		document.fonts?.ready.then(restGlider);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', restGlider);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', restGlider);
			document.documentElement.style.overflow = '';
		};
	});
</script>

<svelte:window on:keydown={onKeydown} />

<header class:scrolled class:hidden class:open>
	<div class="bar">
		<a class="mark" href="/" aria-label="{profile.name} — home">
			<span class="orb"></span>
			<span class="name">HK</span>
		</a>

		<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
		<nav class="links" aria-label="Primary" on:mouseleave={restGlider}>
			<span
				class="glider"
				class:visible={glider.visible}
				style="transform: translateX({glider.left}px); width: {glider.width}px"
			></span>
			{#each links as link, i}
				<a
					href={link.href}
					bind:this={items[i]}
					class:active={isActive(link.href)}
					aria-current={isActive(link.href) ? 'page' : undefined}
					on:mouseenter={() => moveTo(i)}
					on:focus={() => moveTo(i)}
					on:blur={restGlider}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<a class="cta" href="/contact">
			<span class="pulse"></span>
			Let's talk
			<ArrowUpRight size={15} />
		</a>

		<button
			class="toggle"
			type="button"
			aria-label={open ? 'Close menu' : 'Open menu'}
			aria-expanded={open}
			aria-controls="site-menu"
			on:click={() => (open = !open)}
		>
			<span></span><span></span>
		</button>

		<span class="progress" style="transform: scaleX({progress})"></span>
	</div>
</header>

<!-- Full-screen menu for small screens -->
<div id="site-menu" class="menu" class:open inert={!open}>
	<nav aria-label="Menu">
		{#each menuLinks as link, i}
			<a
				href={link.href}
				class:active={isActive(link.href)}
				style="--i: {i}"
				on:click={() => (open = false)}
			>
				<span class="index">{String(i + 1).padStart(2, '0')}</span>
				{link.label}
			</a>
		{/each}
	</nav>

	<div class="foot" style="--i: {menuLinks.length}">
		<a class="email" href="mailto:{profile.email}">{profile.email}</a>
		<div class="socials">
			{#each profile.socials as social}
				<a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
					<SocialIcon id={social.id} size={20} />
				</a>
			{/each}
		</div>
	</div>
</div>

<style>
	header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 50;
		display: flex;
		justify-content: center;
		padding: 1.1rem 1rem 0;
		pointer-events: none;
		transition:
			transform 0.6s var(--ease),
			padding 0.5s var(--ease);
	}

	header.scrolled {
		padding-top: 0.7rem;
	}

	header.hidden {
		transform: translateY(-130%);
	}

	/* Glass bar */
	.bar {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.4rem;
		border-radius: 999px;
		pointer-events: auto;
		overflow: hidden;
		background: linear-gradient(180deg, rgba(34, 34, 38, 0.55), rgba(14, 14, 16, 0.55));
		backdrop-filter: blur(20px) saturate(170%);
		-webkit-backdrop-filter: blur(20px) saturate(170%);
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.1),
			0 18px 50px -20px rgba(0, 0, 0, 0.9);
		transition:
			background 0.5s,
			box-shadow 0.5s,
			border-color 0.5s;
	}

	.scrolled .bar {
		background: linear-gradient(180deg, rgba(26, 26, 30, 0.8), rgba(10, 10, 12, 0.8));
		border-color: rgba(255, 255, 255, 0.14);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.12),
			0 22px 60px -18px rgba(0, 0, 0, 1),
			0 0 44px -18px rgba(255, 138, 61, 0.45);
	}

	.mark {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		height: 2.5rem;
		padding: 0 0.9rem 0 0.75rem;
		border-radius: 999px;
	}

	.orb {
		width: 1.05rem;
		height: 1.05rem;
		border-radius: 50%;
		background: radial-gradient(circle at 32% 28%, #fff1d6, var(--gold) 28%, var(--ember) 62%, #b9380b);
		box-shadow: 0 0 16px 1px rgba(255, 138, 61, 0.6);
		transition: transform 0.7s var(--ease);
	}

	.mark:hover .orb {
		transform: rotate(180deg) scale(1.15);
	}

	.name {
		font-size: 0.82rem;
		font-weight: 600;
		letter-spacing: 0.16em;
	}

	.links {
		position: relative;
		display: flex;
		align-items: center;
	}

	.links a {
		position: relative;
		z-index: 1;
		display: flex;
		align-items: center;
		height: 2.5rem;
		padding: 0 1rem;
		border-radius: 999px;
		font-size: 0.9rem;
		color: var(--muted);
		white-space: nowrap;
		transition: color 0.3s;
	}

	.links a:hover,
	.links a.active {
		color: var(--fg);
	}

	.glider {
		position: absolute;
		top: 0;
		left: 0;
		height: 2.5rem;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.09);
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
		opacity: 0;
		transition:
			transform 0.5s var(--ease),
			width 0.5s var(--ease),
			opacity 0.3s;
	}

	.glider.visible {
		opacity: 1;
	}

	.cta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		height: 2.5rem;
		padding: 0 1.05rem 0 0.95rem;
		margin-left: 0.3rem;
		border-radius: 999px;
		font-size: 0.9rem;
		font-weight: 500;
		color: #0b0b0c;
		background: var(--fg);
		white-space: nowrap;
		transition:
			background-color 0.3s,
			box-shadow 0.4s var(--ease);
	}

	.cta:hover {
		background: #fff;
		box-shadow: 0 0 30px -4px rgba(255, 138, 61, 0.75);
	}

	.cta :global(svg) {
		transition: transform 0.4s var(--ease);
	}

	.cta:hover :global(svg) {
		transform: translate(2px, -2px);
	}

	.pulse {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #1fa35c;
		box-shadow: 0 0 0 0 rgba(31, 163, 92, 0.6);
		animation: pulse 2.2s ease-out infinite;
	}

	@keyframes pulse {
		to {
			box-shadow: 0 0 0 8px rgba(31, 163, 92, 0);
		}
	}

	/* Reading progress along the bottom edge of the bar */
	.progress {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 2px;
		transform-origin: 0 50%;
		background: linear-gradient(90deg, var(--ember-deep), var(--gold));
		pointer-events: none;
	}

	.toggle {
		display: none;
		position: relative;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.08);
	}

	.toggle span {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 1rem;
		height: 1.5px;
		margin-left: -0.5rem;
		background: var(--fg);
		transition: transform 0.5s var(--ease);
	}

	.toggle span:first-child {
		transform: translateY(-3.5px);
	}

	.toggle span:last-child {
		transform: translateY(3.5px);
	}

	.open .toggle span:first-child {
		transform: rotate(45deg);
	}

	.open .toggle span:last-child {
		transform: rotate(-45deg);
	}

	/* ---- Full-screen menu ---- */
	.menu {
		position: fixed;
		inset: 0;
		z-index: 40;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 6.5rem 1.5rem 2rem;
		background: rgba(9, 9, 11, 0.86);
		backdrop-filter: blur(26px) saturate(160%);
		-webkit-backdrop-filter: blur(26px) saturate(160%);
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.45s var(--ease),
			visibility 0s 0.45s;
	}

	.menu.open {
		opacity: 1;
		visibility: visible;
		transition:
			opacity 0.45s var(--ease),
			visibility 0s;
	}

	.menu nav {
		display: grid;
	}

	.menu nav a {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding-block: 0.7rem;
		border-bottom: 1px solid var(--line);
		font-size: clamp(2rem, 9vw, 2.75rem);
		font-weight: 500;
		letter-spacing: -0.04em;
		line-height: 1.1;
		color: var(--fg);
	}

	.menu nav a.active {
		color: var(--ember);
	}

	.index {
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--faint);
	}

	/* Links rise in one after another when the menu opens */
	.menu nav a,
	.foot {
		opacity: 0;
		transform: translateY(22px);
		transition:
			opacity 0.3s,
			transform 0.3s;
	}

	.menu.open nav a,
	.menu.open .foot {
		opacity: 1;
		transform: none;
		transition:
			opacity 0.7s var(--ease) calc(var(--i) * 55ms + 120ms),
			transform 0.7s var(--ease) calc(var(--i) * 55ms + 120ms);
	}

	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.email {
		font-size: 0.95rem;
		color: var(--muted);
		overflow-wrap: anywhere;
	}

	.socials {
		display: flex;
		gap: 0.25rem;
	}

	.socials a {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		color: var(--muted);
	}

	@media (max-width: 767px) {
		.links,
		.cta {
			display: none;
		}

		.toggle {
			display: block;
		}

		.bar {
			width: 100%;
			justify-content: space-between;
		}
	}

	@media (min-width: 768px) {
		.menu {
			display: none;
		}
	}
</style>
