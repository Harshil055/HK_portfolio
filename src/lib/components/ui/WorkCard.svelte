<script>
	import { ArrowUpRight, Github } from 'lucide-svelte';
	import { reveal, tilt } from '$lib/utils';

	export let project;
	export let index = 1;
	export let delay = 0;

	$: flagship = !!project.flagship;
	$: links = project.links ?? {};
	$: layers = project.layers ?? ['Data', 'Services', project.slug];
	$: spec = project.spec ?? [];
	$: number = String(index).padStart(2, '0');
</script>

<div class="wrap" class:flagship use:reveal={delay}>
	<article class="card work tilt" use:tilt={{ max: flagship ? 3.5 : 6 }} style="--tint: {project.tint ?? '#ff8a3d'}">
		<!-- 3D preview: the project's layers as stacked panes that fan apart on hover -->
		<div class="stage" aria-hidden="true">
			<div class="panes">
				{#each layers as layer, i}
					<div class="pane" style="--i: {i}">
						<div class="bar"><i></i><i></i><i></i><span>{layer}</span></div>
						{#if i === layers.length - 1}
							<dl class="spec">
								{#each spec as [key, value]}
									<div><dt>{key}</dt><dd>{value}</dd></div>
								{/each}
							</dl>
						{:else}
							<div class="skeleton"><b></b><b></b><b></b><b></b></div>
						{/if}
					</div>
				{/each}
			</div>
		</div>

		<div class="body">
			<p class="meta eyebrow">
				<span class="num">{number}</span>
				<span>{project.category}</span>
				{#if project.period}<span>{project.period}</span>{/if}
				{#if project.status}<span class="status"><i></i>{project.status}</span>{/if}
			</p>

			<h3>{project.title}</h3>
			<p class="tagline">{project.tagline}</p>
			{#if project.description}
				<p class="description">{project.description}</p>
			{/if}

			{#if project.metrics?.length}
				<ul class="metrics">
					{#each project.metrics as metric}
						<li><strong>{metric.value}</strong><span>{metric.label}</span></li>
					{/each}
				</ul>
			{/if}

			<ul class="tech">
				{#each project.technologies as tech}
					<li class="chip">{tech}</li>
				{/each}
			</ul>

			{#if links.live || links.github || links.repos?.length}
				<div class="links">
					{#if links.live}
						<a class="link" href={links.live} target="_blank" rel="noopener noreferrer">
							Visit live <ArrowUpRight size={16} />
						</a>
					{/if}
					{#if links.github}
						<a class="link" href={links.github} target="_blank" rel="noopener noreferrer">
							<Github size={15} /> Source
						</a>
					{/if}
					{#each links.repos ?? [] as repo}
						<a class="link repo" href={repo.url} target="_blank" rel="noopener noreferrer">
							<Github size={14} /> {repo.name}
						</a>
					{/each}
				</div>
			{/if}
		</div>

		<div class="glare"></div>
	</article>
</div>

<style>
	.wrap {
		height: 100%;
	}

	.work {
		height: 100%;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		transition:
			transform 0.8s var(--ease),
			border-color 0.4s;
	}

	.work:hover {
		border-color: color-mix(in srgb, var(--tint) 38%, transparent);
	}

	/* ---- 3D stage ---- */
	.stage {
		position: relative;
		height: 250px;
		flex: none;
		perspective: 1300px;
		overflow: hidden;
		border-bottom: 1px solid var(--line);
		background:
			radial-gradient(90% 80% at 72% 12%, color-mix(in srgb, var(--tint) 20%, transparent), transparent 62%),
			linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px) 0 0 / 28px 28px,
			linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px) 0 0 / 28px 28px,
			#0c0c0e;
	}

	.panes {
		position: absolute;
		left: 50%;
		top: 50%;
		width: min(290px, 62%);
		height: 168px;
		transform-style: preserve-3d;
		transform: translate(-40%, -58%) rotateX(14deg) rotateY(-27deg) rotateZ(2deg);
		transition: transform 0.9s var(--ease);
	}

	.pane {
		position: absolute;
		inset: 0;
		padding: 0.7rem 0.85rem;
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.13);
		background: linear-gradient(180deg, rgba(34, 34, 38, 0.94), rgba(18, 18, 21, 0.94));
		box-shadow: 0 24px 40px -22px rgba(0, 0, 0, 0.9);
		transform: translate3d(calc(var(--i) * -12px), calc(var(--i) * 24px), calc(var(--i) * 46px));
		transition: transform 0.9s var(--ease);
	}

	.pane:last-child {
		border-color: color-mix(in srgb, var(--tint) 45%, rgba(255, 255, 255, 0.13));
		box-shadow:
			0 24px 40px -22px rgba(0, 0, 0, 0.9),
			0 0 44px -14px color-mix(in srgb, var(--tint) 60%, transparent);
	}

	.work:hover .panes {
		transform: translate(-36%, -60%) rotateX(17deg) rotateY(-32deg) rotateZ(2deg);
	}

	.work:hover .pane {
		transform: translate3d(calc(var(--i) * -18px), calc(var(--i) * 38px), calc(var(--i) * 92px));
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 5px;
		margin-bottom: 0.7rem;
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.62rem;
		letter-spacing: 0.04em;
		color: var(--muted);
		white-space: nowrap;
	}

	.bar i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.16);
	}

	.bar span {
		margin-left: 0.4rem;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Back panes peek out top-right, so their label sits on the right */
	.pane:not(:last-child) .bar span {
		margin-left: auto;
	}

	.pane:last-child .bar span {
		color: var(--tint);
	}

	.spec {
		display: grid;
		gap: 0.36rem;
		font-family: 'Geist Mono', ui-monospace, monospace;
		font-size: 0.66rem;
		line-height: 1.2;
	}

	.spec div {
		display: grid;
		grid-template-columns: 4.6rem 1fr;
		gap: 0.5rem;
	}

	.spec dt {
		color: var(--faint);
	}

	.spec dd {
		color: var(--fg);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.skeleton {
		display: grid;
		gap: 0.5rem;
	}

	.skeleton b {
		height: 7px;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.07);
	}

	.skeleton b:nth-child(1) {
		width: 72%;
	}
	.skeleton b:nth-child(2) {
		width: 90%;
	}
	.skeleton b:nth-child(3) {
		width: 54%;
	}
	.skeleton b:nth-child(4) {
		width: 80%;
	}

	/* ---- Body ---- */
	.body {
		display: flex;
		flex-direction: column;
		flex: 1;
		padding: clamp(1.4rem, 2.6vw, 2rem);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 1rem;
		margin-bottom: 1.1rem;
	}

	.num {
		color: var(--tint);
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: #8ee6a8;
	}

	.status i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
		box-shadow: 0 0 0 0 rgba(142, 230, 168, 0.6);
		animation: pulse 2.2s ease-out infinite;
	}

	@keyframes pulse {
		to {
			box-shadow: 0 0 0 9px rgba(142, 230, 168, 0);
		}
	}

	h3 {
		font-size: clamp(1.5rem, 2.4vw, 1.9rem);
		line-height: 1.1;
		letter-spacing: -0.03em;
		font-weight: 500;
	}

	.tagline {
		margin-top: 0.6rem;
		font-size: 1.02rem;
		line-height: 1.45;
		color: var(--fg);
		opacity: 0.86;
	}

	.description {
		margin-top: 0.85rem;
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 1.6rem;
		padding-top: 1.4rem;
		border-top: 1px solid var(--line);
	}

	.metrics strong {
		display: block;
		font-size: clamp(1.5rem, 2.6vw, 2.1rem);
		font-weight: 500;
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.metrics span {
		display: block;
		margin-top: 0.45rem;
		font-size: 0.8rem;
		line-height: 1.35;
		color: var(--muted);
	}

	.tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 1.5rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 1.4rem;
		margin-top: auto;
		padding-top: 1.6rem;
		font-size: 0.93rem;
	}

	.repo {
		font-size: 0.85rem;
		color: var(--muted);
	}

	/* ---- Flagship: side-by-side on wide screens ---- */
	@media (min-width: 920px) {
		.flagship .work {
			flex-direction: row-reverse;
		}

		.flagship .stage {
			width: 46%;
			height: auto;
			min-height: 460px;
			border-bottom: 0;
			border-left: 1px solid var(--line);
		}

		.flagship .panes {
			width: min(360px, 68%);
			height: 212px;
		}

		.flagship .pane {
			padding: 0.95rem 1.1rem;
		}

		.flagship .bar {
			font-size: 0.72rem;
			margin-bottom: 0.95rem;
		}

		.flagship .spec {
			font-size: 0.78rem;
			gap: 0.5rem;
		}

		.flagship .spec div {
			grid-template-columns: 5.4rem 1fr;
		}

		.flagship .body {
			padding: clamp(2rem, 3.6vw, 3.25rem);
		}

		.flagship h3 {
			font-size: clamp(2.2rem, 4vw, 3.2rem);
		}

		.flagship .tagline {
			font-size: 1.2rem;
		}
	}
</style>
