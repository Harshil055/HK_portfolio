<script>
	import '../app.css';
	import Backdrop from '$lib/components/layout/Backdrop.svelte';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { page } from '$app/stores';
	import { fade } from 'svelte/transition';

	$: key = $page.url.pathname;
</script>

<Backdrop home={key === '/'} />
<div class="grain" aria-hidden="true"></div>

<div class="relative z-10 min-h-screen flex flex-col">
	<Navbar />

	{#key key}
		<main class="flex-1" in:fade={{ duration: 350, delay: 60 }}>
			<slot />
		</main>
	{/key}

	<Footer />
</div>
