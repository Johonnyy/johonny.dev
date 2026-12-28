<script lang="ts">
	import { onMount } from 'svelte';

	let { ondone }: { ondone: () => void } = $props();

	let lines: string[] = $state([]);
	let mem = $state(0);
	let showMem = $state(false);

	const script: [number, string][] = [
		[0, 'JP-0713 BIOS v2.0.13  (c) Johnny Patino'],
		[120, 'CPU: self-taught, est. 2020 ........ OK'],
		[-1, ''], // memory test goes here
		[90, 'Phosphor tube ...................... WARM'],
		[90, 'Mounting /home/johnny .............. OK'],
		[70, 'Loading ventures: freecallme unify jarggin'],
		[70, 'Loading projects: 11 found'],
		[160, 'Starting tty1 ...'],
		[260, '']
	];

	function done() {
		try {
			sessionStorage.setItem('booted', '1');
		} catch {
			/* ignore */
		}
		ondone();
	}

	onMount(() => {
		let cancelled = false;
		const skip = () => {
			cancelled = true;
			done();
		};
		addEventListener('keydown', skip, { once: true });
		addEventListener('pointerdown', skip, { once: true });

		(async () => {
			const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
			for (const [ms, text] of script) {
				if (cancelled) return;
				if (ms === -1) {
					showMem = true;
					for (mem = 0; mem <= 65536; mem += 4096) {
						if (cancelled) return;
						await wait(18);
					}
					mem = 65536;
					continue;
				}
				await wait(ms);
				lines = [...lines, text];
			}
			if (!cancelled) done();
		})();

		return () => {
			cancelled = true;
			removeEventListener('keydown', skip);
			removeEventListener('pointerdown', skip);
		};
	});
</script>

<div class="boot vt glow" role="status" aria-live="polite">
	{#each lines.slice(0, 2) as l, i (i)}<div>{l}</div>{/each}
	{#if showMem}<div>
			Memory test: {String(mem).padStart(5, ' ')}K {mem >= 65536 ? 'OK' : ''}
		</div>{/if}
	{#each lines.slice(2) as l, i (i)}<div>{l || '\u00a0'}</div>{/each}
	<span class="cursor"></span>
	<p class="hint dim">press any key to skip</p>
</div>

<style>
	.boot {
		min-height: 70vh;
		font-size: 22px;
		line-height: 1.35;
		white-space: pre;
		overflow: hidden;
	}
	.hint {
		margin-top: 28px;
		font-size: 18px;
	}
	@media (max-width: 640px) {
		.boot {
			font-size: 17px;
			white-space: pre-wrap;
		}
	}
</style>
