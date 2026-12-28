<script lang="ts">
	import { projects } from '#lib/data.ts';

	let { open = $bindable(null) }: { open?: string | null } = $props();

	const host = (u: string) => u.replace(/^https?:\/\//, '');
	function toggle(id: string) {
		open = open === id ? null : id;
	}
</script>

<div class="ls">
	<div class="total dim">total {projects.length}</div>
	{#each projects as p (p.id)}
		<div class={['row', { open: open === p.id }]} id="p-{p.id}">
			<button class="line" onclick={() => toggle(p.id)} aria-expanded={open === p.id}>
				<span class="perm dim">{open === p.id ? 'drwxr-xr-x' : 'drwxr-x---'}</span>
				<span class="yr dim">{p.year}</span>
				<span class="lang">{p.lang}</span>
				<span class="nm glow">{p.name}/</span>
				<span class="sum">{p.summary}</span>
			</button>
			{#if open === p.id}
				<div class="readme">
					<div class="dim">$ cat {p.name}/README</div>
					<p>{p.detail}</p>
					<div class="links">
						{#if p.url}<a href={p.url} target="_blank" rel="external noopener">
								{host(p.url)} &#8599;
							</a>{/if}
						{#if p.repo}<a href={p.repo} target="_blank" rel="external noopener">
								source &#8599;
							</a>{/if}
					</div>
				</div>
			{/if}
		</div>
	{/each}
	<div class="hint dim">
		click a directory to open it, or type <code>open amber</code> in the shell below
	</div>
</div>

<style>
	.ls {
		font-size: 14px;
	}
	.total {
		margin-bottom: 6px;
	}
	.line {
		all: unset;
		box-sizing: border-box;
		width: 100%;
		display: grid;
		grid-template-columns: 11ch 5ch 11ch 18ch 1fr;
		gap: 1.2ch;
		padding: 3px 6px;
		cursor: pointer;
		white-space: nowrap;
	}
	.line > span {
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.line:hover,
	.line:focus-visible,
	.open .line {
		background: var(--fg);
		color: var(--bg);
	}
	.line:hover span,
	.line:focus-visible span,
	.open .line span {
		color: var(--bg);
		text-shadow: none;
	}
	.readme {
		margin: 6px 0 14px 2ch;
		padding: 8px 0 8px 2ch;
		border-left: 1px solid var(--dim);
	}
	.readme p {
		margin: 6px 0 10px;
		max-width: 72ch;
	}
	.links {
		display: flex;
		gap: 18px;
	}
	.links a {
		text-decoration: none;
		border-bottom: 1px solid var(--dim);
	}
	.links a:hover {
		background: var(--fg);
		color: var(--bg);
	}
	.hint {
		margin-top: 14px;
		font-size: 13px;
	}
	code {
		color: var(--fg);
	}
	@media (max-width: 760px) {
		.line {
			grid-template-columns: 5ch 1fr;
			grid-template-areas: 'yr nm' '. sum';
			white-space: normal;
			row-gap: 0;
		}
		.perm,
		.lang {
			display: none;
		}
		.yr {
			grid-area: yr;
		}
		.nm {
			grid-area: nm;
		}
		.sum {
			grid-area: sum;
			opacity: 0.8;
		}
	}
</style>
