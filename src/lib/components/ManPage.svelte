<script lang="ts">
	import type { Venture } from '$lib/data';
	export let v: Venture;
	export let n: number;
	const up = v.name.toUpperCase();
	const host = (u: string) => u.replace(/^https?:\/\//, '');
</script>

<article class="man" id="v-{v.id}">
	<header class="head">
		<span>{up}({n})</span>
		<span class="mid dim">Johnny's Ventures</span>
		<span>{up}({n})</span>
	</header>

	<h3 class="sh">NAME</h3>
	<p class="ind">
		<b class="name vt glow">{v.name}</b> <span class="dim">-</span>
		{v.tagline}
	</p>

	<h3 class="sh">DESCRIPTION</h3>
	{#each v.body as p}<p class="ind">{p}</p>{/each}

	<h3 class="sh">BUILT WITH</h3>
	<p class="ind stack">
		{#each v.stack as s, i}{#if i > 0}<span class="dim">&nbsp;·&nbsp;</span>{/if}<span>{s}</span
			>{/each}
	</p>

	<footer class="foot">
		<span class="status"><span class="dot" />{v.status}</span>
		<span class="links">
			{#if v.url}<a href={v.url} target="_blank" rel="noopener">{host(v.url)} &#8599;</a>{/if}
			{#if v.repo}<a href={v.repo} target="_blank" rel="noopener">source &#8599;</a>{/if}
			{#if !v.url && !v.repo}<span class="dim">link soon</span>{/if}
		</span>
	</footer>
</article>

<style>
	.man {
		position: relative;
		padding: 18px 22px 16px;
		border: 1px solid var(--faint);
		background: linear-gradient(180deg, var(--glow-soft), transparent 140px);
		transition: border-color 0.2s;
	}
	.man:hover {
		border-color: var(--dim);
	}
	.head {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		font-size: 13px;
		padding-bottom: 10px;
		margin-bottom: 6px;
		border-bottom: 1px dashed var(--faint);
	}
	.sh {
		margin: 14px 0 2px;
		font-size: 13px;
		font-weight: 500;
		letter-spacing: 0.06em;
	}
	.ind {
		margin: 0 0 6px;
		padding-left: 4ch;
		color: var(--fg);
		opacity: 0.92;
	}
	.name {
		font-size: 30px;
		font-weight: 400;
		line-height: 1;
	}
	.stack {
		font-size: 14px;
	}
	.foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 16px;
		padding-top: 10px;
		border-top: 1px dashed var(--faint);
		font-size: 13px;
	}
	.status {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		letter-spacing: 0.1em;
	}
	.dot {
		width: 7px;
		height: 7px;
		background: var(--fg);
		box-shadow: 0 0 8px var(--glow);
		animation: blink 2.4s steps(1) infinite;
	}
	.links {
		display: flex;
		gap: 18px;
	}
	.links a {
		text-decoration: none;
		border-bottom: 1px solid var(--dim);
	}
	.links a:hover,
	.links a:focus-visible {
		background: var(--fg);
		color: var(--bg);
		outline: none;
	}
	@media (max-width: 640px) {
		.mid {
			display: none;
		}
		.ind {
			padding-left: 2ch;
		}
	}
</style>
