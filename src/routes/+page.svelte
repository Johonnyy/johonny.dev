<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { profile, ventures, projects, skills, timeline } from '#lib/data.ts';
	import Prompt from '#lib/components/Prompt.svelte';
	import Boot from '#lib/components/Boot.svelte';
	import ManPage from '#lib/components/ManPage.svelte';
	import ProjectList from '#lib/components/ProjectList.svelte';
	import Shell from '#lib/components/Shell.svelte';

	const banner = `     ██╗ ██████╗ ██╗  ██╗███╗   ██╗███╗   ██╗██╗   ██╗
     ██║██╔═══██╗██║  ██║████╗  ██║████╗  ██║╚██╗ ██╔╝
     ██║██║   ██║███████║██╔██╗ ██║██╔██╗ ██║ ╚████╔╝
██   ██║██║   ██║██╔══██║██║╚██╗██║██║╚██╗██║  ╚██╔╝
╚█████╔╝╚██████╔╝██║  ██║██║ ╚████║██║ ╚████║   ██║
 ╚════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═══╝   ╚═╝
██████╗  █████╗ ████████╗██╗███╗   ██╗ ██████╗
██╔══██╗██╔══██╗╚══██╔══╝██║████╗  ██║██╔═══██╗
██████╔╝███████║   ██║   ██║██╔██╗ ██║██║   ██║
██╔═══╝ ██╔══██║   ██║   ██║██║╚██╗██║██║   ██║
██║     ██║  ██║   ██║   ██║██║ ╚████║╚██████╔╝
╚═╝     ╚═╝  ╚═╝   ╚═╝   ╚═╝╚═╝  ╚═══╝ ╚═════╝`;

	const menu = [
		['1', 'about'],
		['2', 'ventures'],
		['3', 'projects'],
		['4', 'stack'],
		['5', 'log'],
		['6', 'contact']
	];

	const treeLines: [string, string, boolean][] = skills.flatMap((s, i) => {
		const last = i === skills.length - 1;
		return [
			[last ? '└──' : '├──', `${s.group}/`, true] as [string, string, boolean],
			...s.items.map(
				(item, j) =>
					[(last ? '    ' : '│   ') + (j === s.items.length - 1 ? '└──' : '├──'), item, false] as [
						string,
						string,
						boolean
					]
			)
		];
	});

	let booting = $state(false);
	let lastLogin = $state('');
	function bootDone() {
		booting = false;
		document.documentElement.classList.remove('booting');
	}
	let openProject: string | null = $state(null);
	let shell: ReturnType<typeof Shell> | undefined = $state();

	// --- uptime since the first line of code ---
	const since = new Date(profile.codingSince);
	const firstAge = 13;
	let up = $state({ y: 0, d: 0, clock: '00:00:00' });
	function computeUptime() {
		const now = new Date();
		// Most recent anniversary of the start date, then count days and time since it.
		const annivIn = (year: number) =>
			new Date(year, since.getMonth(), since.getDate(), since.getHours(), since.getMinutes());
		let y = now.getFullYear() - since.getFullYear();
		if (annivIn(since.getFullYear() + y) > now) y--;
		const ms = now.getTime() - annivIn(since.getFullYear() + y).getTime();
		const d = Math.floor(ms / 86400000);
		const rest = Math.floor((ms % 86400000) / 1000);
		const hh = String(Math.floor(rest / 3600)).padStart(2, '0');
		const mm = String(Math.floor((rest % 3600) / 60)).padStart(2, '0');
		const ss = String(rest % 60).padStart(2, '0');
		up = { y, d, clock: `${hh}:${mm}:${ss}` };
	}
	computeUptime();

	function goto(id: string) {
		const el = document.getElementById(id);
		if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	function jump(e: MouseEvent, id: string) {
		e.preventDefault();
		goto(id);
	}

	async function openP(id: string) {
		openProject = id;
		await tick();
		goto(`p-${id}`);
	}

	function onKey(e: KeyboardEvent) {
		const t = e.target as HTMLElement;
		if (
			booting ||
			t.tagName === 'INPUT' ||
			t.tagName === 'TEXTAREA' ||
			e.metaKey ||
			e.ctrlKey ||
			e.altKey
		)
			return;
		const hit = menu.find(([k]) => k === e.key);
		if (hit) {
			e.preventDefault();
			goto(hit[1]);
		} else if (e.key === '/' || e.key === ':') {
			e.preventDefault();
			goto('shell');
			setTimeout(() => shell?.focus(), 350);
		}
	}

	onMount(() => {
		booting = document.documentElement.classList.contains('booting');
		lastLogin = new Date().toDateString();
		const id = setInterval(computeUptime, 1000);
		return () => clearInterval(id);
	});
</script>

<svelte:head>
	<title>Johnny Patino — johonny.dev</title>
	<meta
		name="description"
		content="Johnny Patino: self-taught developer since 13, Computer Engineering at the University of Maryland. Owner of FreeCallMe, co-founder and CTO of Unify, founder of Jarggin."
	/>
</svelte:head>

<svelte:window onkeydown={onKey} />

{#if booting}
	<Boot ondone={bootDone} />
{/if}
<div class="page" hidden={booting}>
	<!-- HERO -->
	<header class="hero">
		<div class="topline dim">
			<span>Last login: {lastLogin || '---'} on tty1</span>
			<span>College Park, MD</span>
		</div>

		<div class="fetch">
			<h1 class="banner-wrap">
				<span class="sr-only">{profile.name}</span>
				<pre class="banner ghost" aria-hidden="true">{banner}</pre>
				<pre class="banner glow" aria-hidden="true">{banner}</pre>
				<span class="banner-sm vt glow" aria-hidden="true">JOHNNY<br />PATINO</span>
			</h1>
			<dl class="neo">
				<dt class="glow">johnny<span class="dim">@</span>umd</dt>
				<dd class="rule dim">-------------</dd>
				<dt>school</dt>
				<dd>UMD, {profile.year.toLowerCase()}</dd>
				<dt>major</dt>
				<dd>Computer Engineering</dd>
				<dt>minor</dt>
				<dd>Entrepreneurship in Tech</dd>
				<dt>shell</dt>
				<dd>self-taught, age 13</dd>
				<dt>uptime</dt>
				<dd>{up.y}y {up.d}d</dd>
				<dt>ventures</dt>
				<dd>{ventures.map((v) => v.name.toLowerCase()).join(', ')}</dd>
				<dd class="swatch" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></dd>
			</dl>
		</div>

		<p class="lede">
			Computer engineer in training. Founder by habit.<br />
			Self-taught since 13. This year I bought a $700 website and grew it to 26,000+ accounts.
		</p>

		<nav class="menu" aria-label="Sections">
			{#each menu as [k, label] (k)}
				<a href="#{label}" onclick={(e) => jump(e, label)}><span class="key">{k}</span>{label}</a>
			{/each}
			<a href="#shell" onclick={(e) => jump(e, 'shell')}><span class="key">/</span>shell</a>
		</nav>
	</header>

	<!-- ABOUT -->
	<Prompt id="about" cmd="cat about.txt">
		<div class="about">
			<div class="bio">
				<p>
					Hey, I'm <span class="hl">Johnny</span>. I'm a
					<span class="hl">{profile.year.toLowerCase()}</span>
					at the <span class="hl">{profile.school}</span>, working toward a
					<span class="hl">{profile.degree}</span> with a minor in
					<span class="hl">{profile.minor}</span>.
				</p>
				<p>
					Nobody taught me to code. Around 7th grade I wanted a Discord bot that didn't exist, so I
					figured out how to write one. Then a voice assistant. Then web apps that real people log
					into. Somewhere in there the projects turned into companies.
				</p>
				<p>
					Now I run two companies alongside my classes. I bought
					<a href="#v-freecallme" onclick={(e) => jump(e, 'v-freecallme')}>FreeCallMe</a>
					for about $700 in May 2026 and rebuilt it solo into a calling platform with more than 26,000
					accounts. I'm also co-founder and CTO of
					<a href="#v-unify" onclick={(e) => jump(e, 'v-unify')}>Unify</a>, a campus app live at
					Maryland and Edinburgh. Before both of those came
					<a href="#v-jarggin" onclick={(e) => jump(e, 'v-jarggin')}>Jarggin</a>, and on the side I
					run a self-hosted AI agent setup I built for myself.
				</p>
			</div>

			<fieldset class="panel">
				<legend>uptime</legend>
				<div class="up vt glow">
					{up.y}<small>y</small>
					{up.d}<small>d</small>
					<span class="clock">{up.clock}</span>
				</div>
				<div class="dim cap">since first line of code, 2020</div>
				<dl>
					<dt>age at boot</dt>
					<dd>{firstAge}</dd>
					<dt>ventures</dt>
					<dd>{ventures.length}</dd>
					<dt>side projects</dt>
					<dd>{projects.length}+</dd>
					<dt>users served</dt>
					<dd>26,000+</dd>
					<dt>major</dt>
					<dd>CompE</dd>
					<dt>minor</dt>
					<dd>Entrepreneurship</dd>
				</dl>
			</fieldset>
		</div>
	</Prompt>

	<!-- VENTURES -->
	<Prompt id="ventures" cmd="man ventures">
		<div class="ventures">
			{#each ventures as v, i (v.id)}
				<ManPage {v} n={i + 1} />
			{/each}
		</div>
	</Prompt>

	<!-- PROJECTS -->
	<Prompt id="projects" cmd="ls -l ~/projects">
		<ProjectList bind:open={openProject} />
	</Prompt>

	<!-- STACK -->
	<Prompt id="stack" cmd="tree ~/stack">
		<div class="tree">
			<div class="glow">~/stack</div>
			{#each treeLines as [branch, text, isGroup], i (i)}
				<div><span class="dim">{branch}</span> <span class={{ grp: isGroup }}>{text}</span></div>
			{/each}
			<div class="dim sum">
				{skills.length} directories, {skills.reduce((n, s) => n + s.items.length, 0)} files
			</div>
		</div>
	</Prompt>

	<!-- LOG -->
	<Prompt id="log" cmd="git log --reverse --oneline life">
		<ol class="gitlog">
			{#each timeline as t, i (i)}
				<li>
					<span class="graph dim">*</span>
					<span class="sha">{(0x7e3a1 + i * 0x2f19).toString(16)}</span>
					<span class="when">{t.when}</span>
					<span class="what">
						{#if i === timeline.length - 1}<span class="head">(HEAD -&gt; main)</span>
						{/if}{t.what}
					</span>
				</li>
			{/each}
		</ol>
	</Prompt>

	<!-- CONTACT -->
	<Prompt id="contact" cmd="./contact.sh">
		<div class="contact">
			<p>Building something, hiring an intern, or just want to talk shop? Reach out.</p>
			<ul>
				<li>
					<span class="dim">github</span>
					<a href={profile.github} target="_blank" rel="external noopener">github.com/johonnyy</a>
				</li>
				{#if profile.email}<li>
						<span class="dim">email</span>
						<a href="mailto:{profile.email}" rel="external">{profile.email}</a>
					</li>{/if}
				{#if profile.linkedin}<li>
						<span class="dim">linkedin</span>
						<a href={profile.linkedin} target="_blank" rel="external noopener">
							{profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
						</a>
					</li>{/if}
			</ul>
		</div>
	</Prompt>

	<!-- SHELL -->
	<section id="shell" class="shell-wrap">
		<Shell bind:this={shell} ongoto={goto} onopen={openP} />
	</section>

	<footer class="bottom dim">
		<span>&copy; {new Date().getFullYear()} Johnny Patino</span>
		<span>hand-built in SvelteKit. no templates were harmed.</span>
	</footer>
</div>

<style>
	/* ---------- hero ---------- */
	.hero {
		min-height: calc(100vh - 160px);
		display: flex;
		flex-direction: column;
		justify-content: center;
		margin-bottom: 64px;
	}
	.topline {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		font-size: 13px;
		margin-bottom: 40px;
	}
	.fetch {
		display: flex;
		align-items: flex-start;
		gap: 48px;
		margin: 0 0 30px;
	}
	.banner-wrap {
		position: relative;
		margin: 0;
		font-weight: 400;
		flex: none;
	}
	.neo {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 1px 1.5ch;
		margin: 4px 0 0;
		font-size: 13px;
	}
	.neo dt {
		color: var(--fg-hot);
	}
	.neo dt:first-child,
	.neo .rule,
	.neo .swatch {
		grid-column: 1 / -1;
	}
	.neo dd {
		margin: 0;
	}
	.swatch {
		display: flex;
		margin-top: 10px !important;
	}
	.swatch i {
		width: 22px;
		height: 12px;
		background: var(--fg);
	}
	.swatch i:nth-child(2) {
		opacity: 0.7;
	}
	.swatch i:nth-child(3) {
		opacity: 0.45;
	}
	.swatch i:nth-child(4) {
		opacity: 0.25;
	}
	.swatch i:nth-child(5) {
		opacity: 0.1;
	}
	@media (max-width: 1180px) {
		.neo {
			display: none;
		}
	}
	.banner {
		margin: 0;
		font-family: 'IBM Plex Mono', monospace;
		font-size: clamp(7px, 1.5vw, 17px);
		line-height: 1.12;
		color: var(--fg);
	}
	.banner.ghost {
		position: absolute;
		inset: 0;
		transform: translate(3px, 2px);
		color: var(--fg);
		opacity: 0.16;
		filter: blur(1.2px);
	}
	.banner-sm {
		display: none;
		font-size: 76px;
		line-height: 0.86;
	}
	.lede {
		margin: 0 0 34px;
		font-size: 17px;
		max-width: 60ch;
	}
	.menu {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 22px;
		font-size: 14px;
	}
	.menu a {
		text-decoration: none;
		padding: 2px 4px 2px 0;
	}
	.menu a:hover,
	.menu a:focus-visible {
		background: var(--fg);
		color: var(--bg);
		outline: none;
	}
	.menu a:hover .key,
	.menu a:focus-visible .key {
		background: var(--bg);
		color: var(--fg);
	}
	.key {
		display: inline-block;
		min-width: 1.8ch;
		margin-right: 0.8ch;
		text-align: center;
		background: var(--faint);
		color: var(--fg-hot);
	}

	/* ---------- about ---------- */
	.about {
		display: grid;
		grid-template-columns: 1fr 300px;
		gap: 40px;
		align-items: start;
	}
	.bio p {
		margin: 0 0 16px;
		max-width: 62ch;
	}
	.hl {
		color: var(--fg-hot);
	}
	.bio a {
		text-decoration: none;
		border-bottom: 1px solid var(--dim);
	}
	.bio a:hover {
		background: var(--fg);
		color: var(--bg);
	}
	.panel {
		margin: 0;
		padding: 10px 16px 14px;
		border: 1px solid var(--dim);
	}
	legend {
		padding: 0 6px;
		font-size: 13px;
		color: var(--fg-hot);
	}
	.up {
		font-size: 44px;
		line-height: 1;
		white-space: nowrap;
	}
	.up small {
		font-size: 24px;
		color: var(--dim);
		margin-right: 4px;
	}
	.up .clock {
		display: block;
		margin-top: 4px;
		font-size: 34px;
	}
	.cap {
		font-size: 12px;
		margin: 6px 0 12px;
	}
	.panel dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 2px 12px;
		margin: 0;
		padding-top: 10px;
		border-top: 1px dashed var(--faint);
		font-size: 13px;
	}
	.panel dt {
		color: var(--dim);
	}
	.panel dd {
		margin: 0;
		text-align: right;
	}

	/* ---------- ventures ---------- */
	.ventures {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 22px;
	}

	/* ---------- tree ---------- */
	.tree {
		font-size: 14px;
		line-height: 1.5;
	}
	.tree > div {
		white-space: pre;
	}
	.tree .sum {
		margin-top: 10px;
	}
	.grp {
		color: var(--fg-hot);
	}

	/* ---------- git log ---------- */
	.gitlog {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 14px;
	}
	.gitlog li {
		display: grid;
		grid-template-columns: 2ch 6ch 6ch 1fr;
		gap: 1.2ch;
		padding: 4px 0;
		position: relative;
	}
	.gitlog li:not(:last-child)::before {
		content: '';
		position: absolute;
		left: 0.45ch;
		top: 1.5em;
		bottom: -0.4em;
		border-left: 1px solid var(--faint);
	}
	.sha {
		color: var(--fg-hot);
	}
	.when {
		color: var(--dim);
	}
	.head {
		font-size: 13px;
		color: var(--fg-hot);
		margin-right: 1ch;
	}

	/* ---------- contact ---------- */
	.contact p {
		margin: 0 0 12px;
	}
	.contact ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.contact li {
		display: grid;
		grid-template-columns: 10ch 1fr;
	}
	.contact a {
		text-decoration: none;
		border-bottom: 1px solid var(--dim);
		justify-self: start;
	}
	.contact a:hover {
		background: var(--fg);
		color: var(--bg);
	}

	.shell-wrap {
		margin-bottom: 40px;
		scroll-margin-top: 24px;
	}
	.bottom {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 8px;
		font-size: 12px;
	}

	@media (max-width: 760px) {
		.about {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 560px) {
		.banner {
			display: none;
		}
		.banner-sm {
			display: block;
		}
		.topline span:last-child {
			display: none;
		}
		.gitlog li {
			grid-template-columns: 2ch 6ch 1fr;
		}
		.sha {
			display: none;
		}
	}
</style>
