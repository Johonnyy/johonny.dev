<script lang="ts">
	import { tick } from 'svelte';
	import { theme } from '#lib/theme.svelte.ts';
	import { profile, ventures, projects, skills } from '#lib/data.ts';

	let { ongoto, onopen }: { ongoto: (id: string) => void; onopen: (id: string) => void } = $props();

	type Line = { id: number; kind: 'in' | 'out' | 'err'; text: string };
	let nextId = 1;
	let lines: Line[] = $state([
		{ id: 0, kind: 'out', text: "type 'help' to see what this thing can do." }
	]);
	let value = $state('');
	let history: string[] = $state([]);
	let hIndex = -1;
	let input: HTMLInputElement;
	let log: HTMLElement;

	export function focus() {
		input?.focus({ preventScroll: true });
	}

	const help = [
		'  whoami            who is this guy',
		'  about             jump to the bio',
		'  ventures          list FreeCallMe, Unify, Jarggin',
		'  projects | ls     list the smaller builds',
		'  open <name>       open a project or venture',
		'  skills            what I work with',
		'  theme [green|amber]   swap the phosphor',
		'  contact           how to reach me',
		'  history | clear'
	];

	function out(text: string | string[], kind: Line['kind'] = 'out') {
		const arr = Array.isArray(text) ? text : [text];
		lines = [...lines, ...arr.map((t) => ({ id: nextId++, kind, text: t }))];
	}

	function run(raw: string) {
		const cmd = raw.trim();
		lines = [...lines, { id: nextId++, kind: 'in', text: cmd }];
		if (!cmd) return;
		history = [cmd, ...history].slice(0, 50);
		const [name, ...args] = cmd.split(/\s+/);
		const arg = args.join(' ').toLowerCase();

		switch (name.toLowerCase()) {
			case 'help':
			case '?':
				out(help);
				break;
			case 'whoami':
				out([
					`${profile.name}. ${profile.year} at ${profile.school}.`,
					`${profile.degree}, minor in ${profile.minor}.`,
					'Self-taught since 13. Owner of FreeCallMe, co-founder and CTO of Unify.'
				]);
				break;
			case 'about':
			case 'cd':
				ongoto(arg && arg !== '~' ? arg : 'about');
				out(`-> ${arg && arg !== '~' ? arg : 'about'}`);
				break;
			case 'ventures':
				out(ventures.map((v) => `  ${v.name.padEnd(12)} ${v.tagline}`));
				ongoto('ventures');
				break;
			case 'ls':
			case 'projects':
				out(projects.map((p) => `  ${p.name.padEnd(18)} ${p.lang}`));
				ongoto('projects');
				break;
			case 'open':
			case 'cat': {
				if (!arg) {
					out('usage: open <name>   (try: open jarggin)', 'err');
					break;
				}
				const v = ventures.find((x) => x.id === arg || x.name.toLowerCase() === arg);
				const p = projects.find(
					(x) =>
						x.id === arg || x.name.toLowerCase() === arg || x.name.toLowerCase().startsWith(arg)
				);
				if (v) {
					out(`opening ${v.name}...`);
					ongoto(`v-${v.id}`);
				} else if (p) {
					out(`opening ${p.name}/ ...`);
					onopen(p.id);
				} else out(`open: ${arg}: no such file or directory`, 'err');
				break;
			}
			case 'skills':
				out(skills.map((s) => `  ${s.group.padEnd(10)} ${s.items.join(', ')}`));
				break;
			case 'theme':
			case 'phosphor':
				if (arg === 'green' || arg === 'amber') theme.set(arg);
				else theme.toggle();
				out(`phosphor set to ${theme.current}.`);
				break;
			case 'contact':
				out([
					`  github   ${profile.github}`,
					...(profile.email ? [`  email    ${profile.email}`] : [])
				]);
				ongoto('contact');
				break;
			case 'history':
				out(
					history
						.slice(1)
						.reverse()
						.map((h, i) => `  ${String(i + 1).padStart(3)}  ${h}`)
				);
				break;
			case 'clear':
				lines = [];
				break;
			case 'date':
				out(new Date().toString());
				break;
			case 'echo':
				out(args.join(' '));
				break;
			case 'pwd':
				out('/home/johnny');
				break;
			case 'sudo':
				out('johnny is not in the sudoers file. This incident will be reported.', 'err');
				break;
			case 'rm':
				out('nice try.', 'err');
				break;
			case 'vim':
			case 'vi':
				out("you'd never get out. try 'open' instead.", 'err');
				break;
			case 'exit':
			case 'logout':
				out('there is no escape. (scroll up)');
				break;
			case 'hello':
			case 'hi':
				out('hey. type help.');
				break;
			default:
				out(`${name}: command not found. try 'help'.`, 'err');
		}
	}

	async function onKey(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			run(value);
			value = '';
			hIndex = -1;
			await tick();
			log.scrollTop = log.scrollHeight;
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (hIndex < history.length - 1) value = history[++hIndex];
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			hIndex = Math.max(-1, hIndex - 1);
			value = hIndex === -1 ? '' : history[hIndex];
		} else if (e.key === 'l' && e.ctrlKey) {
			e.preventDefault();
			lines = [];
		}
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div class="shell" onclick={focus}>
	<div class="bar">
		<span>tty1 — /bin/jsh</span>
		<span class="dim">up/down: history · ctrl+l: clear</span>
	</div>
	<div class="log" bind:this={log} aria-live="polite">
		{#each lines as l (l.id)}
			{#if l.kind === 'in'}
				<div><span class="dim">johnny@umd:~$</span> {l.text}</div>
			{:else}
				<div class={['o', { err: l.kind === 'err' }]}>{l.text}</div>
			{/if}
		{/each}
		<label class="row">
			<span class="dim">johnny@umd:~$</span>
			<span class="sr-only">command</span>
			<input
				bind:this={input}
				bind:value
				onkeydown={onKey}
				spellcheck="false"
				autocomplete="off"
				autocapitalize="off"
				enterkeyhint="go"
			/>
		</label>
	</div>
</div>

<style>
	.shell {
		border: 1px solid var(--dim);
		background: rgba(0, 0, 0, 0.35);
		font-size: 14px;
		cursor: text;
	}
	.bar {
		display: flex;
		justify-content: space-between;
		gap: 10px;
		padding: 4px 12px;
		background: var(--fg);
		color: var(--bg);
		font-size: 12px;
		letter-spacing: 0.05em;
	}
	.bar .dim {
		color: var(--bg);
		opacity: 0.7;
	}
	.log {
		height: 260px;
		overflow-y: auto;
		padding: 10px 12px;
		scrollbar-width: thin;
		scrollbar-color: var(--faint) transparent;
	}
	.o {
		white-space: pre-wrap;
	}
	.err {
		color: var(--fg-hot);
	}
	.row {
		display: flex;
		gap: 1ch;
	}
	input {
		flex: 1;
		min-width: 0;
		background: transparent;
		border: 0;
		outline: 0;
		padding: 0;
		font: inherit;
		color: var(--fg);
		caret-color: var(--fg);
		text-shadow: 0 0 6px var(--glow);
	}
	@media (max-width: 640px) {
		.bar .dim {
			display: none;
		}
		input {
			font-size: 16px; /* stops iOS from zooming on focus */
		}
	}
</style>
