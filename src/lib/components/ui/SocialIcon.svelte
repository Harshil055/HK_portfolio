<script>
	import { Github, Linkedin, BookOpen, Mail, Link } from 'lucide-svelte';

	export let id = '';
	export let size = 18;

	const icons = { github: Github, linkedin: Linkedin, blog: BookOpen, email: Mail };
</script>

<svelte:component this={icons[id] ?? Link} {size} />
