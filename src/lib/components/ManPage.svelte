<script lang="ts">
	import type { Venture } from '#lib/data.ts';

	let { v, n }: { v: Venture; n: number } = $props();

	const up = $derived(v.name.toUpperCase());
	const fmt = (x: string | number) => (typeof x === 'number' ? x.toLocaleString('en-US') : x);
	const hasMore = $derived(
		!!(v.story || v.results || v.tech.length || v.bugs.length || v.upcoming)
	);
	const max = $derived(
		v.results ? Math.max(...v.results.rows.map((r) => Number(r[v.results!.barCol]))) : 1
	);
	const BAR = 22;
	const bar = (x: number) => {
		const full = Math.max(1, Math.round((x / max) * BAR));
		return '█'.repeat(full) + '░'.repeat(BAR - full);
	};

	let open = $state(false);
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

	<h3 class="sh">SYNOPSIS</h3>
	<p class="ind">{v.role} <span class="dim">·</span> <span class="dim">{v.period}</span></p>

	{#if v.stats.length}
		<dl class="stats">
			{#each v.stats as s (s.label)}
				<div>
					<dt class="vt glow">{s.value}</dt>
					<dd class="dim">{s.label}</dd>
				</div>
			{/each}
		</dl>
	{/if}

	<h3 class="sh">DESCRIPTION</h3>
	{#each v.body as p, i (i)}<p class="ind">{p}</p>{/each}

	{#if hasMore}
		<button class="more" onclick={() => (open = !open)} aria-expanded={open}>
			[{open ? '-' : '+'}] {open ? 'collapse' : 'read the full page'}
			<span class="dim">
				{[
					v.story ? (v.storyTitle ?? 'HISTORY') : '',
					v.results || v.extraResults ? 'RESULTS' : '',
					v.tech.length ? 'IMPLEMENTATION' : '',
					v.bugs.length ? 'BUGS' : ''
				]
					.filter(Boolean)
					.join('  ')}
			</span>
		</button>
	{/if}

	{#if open}
		<div class="full">
			{#if v.story}
				<h3 class="sh">{v.storyTitle ?? 'HISTORY'}</h3>
				<ol class="ind list">
					{#each v.story as s, i (i)}<li>
							<span class="num">{i + 1}.</span><span>{s}</span>
						</li>{/each}
				</ol>
			{/if}

			{#if v.results || v.extraResults}
				<h3 class="sh">RESULTS</h3>
				{#if v.results}
					<div class="ind tablewrap">
						<table>
							<caption class="dim">{v.results.caption}</caption>
							<thead>
								<tr>
									{#each v.results.cols as c, i (c)}<th class={{ r: i > 0 }}>{c}</th>{/each}
									<th class="barh" aria-hidden="true"></th>
								</tr>
							</thead>
							<tbody>
								{#each v.results.rows as row (row[0])}
									<tr>
										{#each row as cell, i (i)}<td class={{ r: i > 0 }}>{fmt(cell)}</td>{/each}
										<td class="bar" aria-hidden="true">{bar(Number(row[v.results.barCol]))}</td>
									</tr>
								{/each}
							</tbody>
						</table>
						{#if v.results.note}<p class="note dim">{v.results.note}</p>{/if}
					</div>
				{/if}
				{#if v.extraResults}
					<ul class="ind list">
						{#each v.extraResults as r, i (i)}<li>
								<span class="num">-</span><span>{r}</span>
							</li>{/each}
					</ul>
				{/if}
			{/if}

			{#if v.tech.length}
				<h3 class="sh">IMPLEMENTATION</h3>
				{#each v.tech as t (t.title)}
					<p class="ind"><b class="term">{t.title}.</b> {t.text}</p>
				{/each}
			{/if}

			{#if v.bugs.length}
				<h3 class="sh">BUGS</h3>
				{#each v.bugs as b (b.title)}
					<p class="ind"><b class="term">{b.title}</b> {b.text}</p>
				{/each}
			{/if}

			{#if v.upcoming}
				<h3 class="sh">IN DEVELOPMENT</h3>
				<p class="ind"><b class="term">{v.upcoming.title}.</b> {v.upcoming.text}</p>
			{/if}
		</div>
	{/if}

	<h3 class="sh">BUILT WITH</h3>
	<ul class="ind stack">
		{#each v.stack as s (s)}<li class="item">{s}</li>{/each}
	</ul>

	<footer class="foot">
		<span class="status"><span class="dot"></span>{v.status}</span>
		<span class="links">
			<span class="dim">SEE ALSO</span>
			{#each v.links as l (l.url)}<a href={l.url} target="_blank" rel="external noopener">
					{l.label} &#8599;
				</a>{/each}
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
		margin: 16px 0 4px;
		font-size: 13px;
		font-weight: 500;
		letter-spacing: 0.06em;
	}
	.ind {
		margin: 0 0 8px;
		padding-left: 4ch;
		max-width: 92ch;
	}
	.name {
		font-size: 30px;
		font-weight: 400;
		line-height: 1;
	}
	.term {
		font-weight: 500;
		color: var(--fg-hot);
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0;
		margin: 16px 0 4px 4ch;
		border: 1px solid var(--faint);
	}
	.stats > div {
		padding: 10px 14px 8px;
	}
	.stats > div + div {
		border-left: 1px solid var(--faint);
	}
	.stats dt {
		font-size: 38px;
		line-height: 1;
	}
	.stats dd {
		margin: 4px 0 0;
		font-size: 12px;
		line-height: 1.3;
	}

	.more {
		all: unset;
		box-sizing: border-box;
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0 2ch;
		margin: 8px 0 0 4ch;
		padding: 2px 6px;
		cursor: pointer;
		font-size: 13px;
	}
	.more:hover,
	.more:focus-visible {
		background: var(--fg);
		color: var(--bg);
	}
	.more:hover .dim,
	.more:focus-visible .dim {
		color: var(--bg);
	}
	.full {
		animation: scan 0.45s steps(12) both;
	}
	@keyframes scan {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}

	.list {
		list-style: none;
	}
	.list li {
		display: grid;
		grid-template-columns: 3ch 1fr;
		margin-bottom: 4px;
	}
	.num {
		color: var(--dim);
	}

	.tablewrap {
		overflow-x: auto;
	}
	table {
		border-collapse: collapse;
		font-size: 13px;
		font-variant-numeric: tabular-nums;
	}
	caption {
		text-align: left;
		padding-bottom: 4px;
	}
	th {
		font-weight: 400;
		color: var(--dim);
		text-align: left;
		border-bottom: 1px dashed var(--faint);
	}
	th,
	td {
		padding: 2px 1.6ch 2px 0;
		white-space: nowrap;
	}
	.r {
		text-align: right;
	}
	.bar {
		padding-left: 1ch;
		letter-spacing: -0.05em;
		text-shadow: 0 0 6px var(--glow);
	}
	.note {
		font-size: 12px;
		margin: 6px 0 10px;
		white-space: normal;
	}

	.stack {
		display: flex;
		flex-wrap: wrap;
		gap: 2px 0;
		list-style: none;
		font-size: 14px;
	}
	.item:not(:first-child)::before {
		content: '·';
		margin: 0 1.2ch;
		color: var(--dim);
	}
	.man {
		min-width: 0;
		overflow-wrap: break-word;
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
		flex-wrap: wrap;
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
	@media (max-width: 760px) {
		.stats {
			grid-template-columns: repeat(2, 1fr);
			margin-left: 0;
		}
		.stats > div:nth-child(3) {
			border-left: 0;
		}
		.stats > div:nth-child(n + 3) {
			border-top: 1px solid var(--faint);
		}
	}
	@media (max-width: 640px) {
		.mid {
			display: none;
		}
		.ind,
		.more {
			padding-left: 0;
			margin-left: 0;
		}
		.stats dt {
			font-size: 30px;
		}
	}
</style>
