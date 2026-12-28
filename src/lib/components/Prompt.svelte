<script lang="ts">
	// A section header that looks like a shell prompt. The command types itself
	// out when it scrolls into view, then the section's output scans in.
	import { onMount, type Snippet } from 'svelte';

	let {
		cmd,
		id = undefined,
		path = '~',
		children
	}: { cmd: string; id?: string; path?: string; children: Snippet } = $props();

	let el: HTMLElement;
	// Server render shows the full command; the client erases it and types it back.
	// svelte-ignore state_referenced_locally
	let typed = $state(cmd);
	let phase: 'static' | 'waiting' | 'typing' | 'done' = $state('static');

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		phase = 'waiting';
		typed = '';
		const io = new IntersectionObserver(
			(entries) => {
				if (!entries[0].isIntersecting) return;
				io.disconnect();
				phase = 'typing';
				let i = 0;
				const tick = () => {
					i++;
					typed = cmd.slice(0, i);
					if (i < cmd.length) setTimeout(tick, 22 + Math.random() * 45);
					else setTimeout(() => (phase = 'done'), 160);
				};
				setTimeout(tick, 120);
			},
			{ threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
		);
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<section {id} bind:this={el} class="block">
	<h2 class="prompt">
		<span class="who">johnny@umd</span><span class="dim">:</span><span class="path">
			{path}
		</span><span class="dim">$</span>
		<span class="cmd glow">{typed}</span>{#if phase === 'waiting' || phase === 'typing'}<span
				class="cursor"
			></span>{/if}
	</h2>
	<div
		class={['out', { hidden: phase === 'waiting' || phase === 'typing', scan: phase === 'done' }]}
	>
		{@render children()}
	</div>
</section>

<style>
	.block {
		margin: 0 0 88px;
		scroll-margin-top: 24px;
	}
	.prompt {
		margin: 0 0 22px;
		font-size: 15px;
		font-weight: 400;
		word-break: break-word;
	}
	.who {
		color: var(--dim);
	}
	.path {
		color: var(--dim);
		opacity: 0.8;
	}
	.cmd {
		color: var(--fg);
	}
	.out.hidden {
		visibility: hidden;
	}
	.out.scan {
		animation: scan 0.55s steps(14) both;
	}
	@keyframes scan {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
</style>
