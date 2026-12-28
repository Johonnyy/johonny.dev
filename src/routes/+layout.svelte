<script lang="ts">
	import type { Snippet } from 'svelte';
	import '../app.css';
	import { theme } from '#lib/theme.svelte.ts';

	let { children }: { children: Snippet } = $props();
</script>

<div class="monitor">
	<main class="screen" id="screen">
		<div class="content">
			{@render children()}
		</div>
	</main>
	<div class="overlay scanlines" aria-hidden="true"></div>
	<div class="overlay vignette" aria-hidden="true"></div>

	<footer class="chin">
		<span class="badge vt">JP-0713 <i>monochrome display</i></span>

		<button
			class="switch"
			onclick={() => theme.toggle()}
			aria-label="Switch phosphor color, currently {theme.current}"
			title="Switch phosphor"
		>
			<span class={['label vt', { on: theme.current === 'green' }]}>P1 GRN</span>
			<span class="track">
				<span class={['knob', { right: theme.current === 'amber' }]}></span>
			</span>
			<span class={['label vt', { on: theme.current === 'amber' }]}>P3 AMB</span>
		</button>

		<span class="power"><span class="led"></span>PWR</span>
	</footer>
</div>

<style>
	.monitor {
		position: fixed;
		inset: 0;
		display: grid;
		grid-template-rows: 1fr auto;
		padding: 14px 14px 0;
		background:
			radial-gradient(ellipse at 50% 0%, #2a2925 0%, transparent 60%),
			repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.012) 0 1px, transparent 1px 3px),
			#181715;
	}

	.screen {
		position: relative;
		overflow-y: auto;
		overflow-x: hidden;
		border-radius: 22px / 18px;
		background: radial-gradient(ellipse at 50% 45%, var(--ghost) 0%, var(--bg) 75%);
		box-shadow:
			inset 0 0 0 2px #000,
			inset 0 0 60px rgba(0, 0, 0, 0.9),
			0 0 0 6px #0d0c0b,
			0 0 0 7px #2c2a26;
		scrollbar-width: thin;
		scrollbar-color: var(--faint) transparent;
		animation: flicker 6s infinite;
		transition: background 0.4s;
	}

	.content {
		max-width: 1120px;
		margin: 0 auto;
		padding: 34px 28px 60px;
	}

	.overlay {
		position: absolute;
		left: 14px;
		right: 14px;
		top: 14px;
		bottom: 52px;
		border-radius: 22px / 18px;
		pointer-events: none;
	}

	.scanlines {
		background: repeating-linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0) 0px,
			rgba(0, 0, 0, 0) 2px,
			rgba(0, 0, 0, 0.28) 3px
		);
		mix-blend-mode: multiply;
	}

	.vignette {
		background:
			radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.55) 100%),
			linear-gradient(160deg, rgba(255, 255, 255, 0.035) 0%, transparent 30%);
	}

	@keyframes flicker {
		0%,
		100% {
			filter: brightness(1);
		}
		47% {
			filter: brightness(1);
		}
		48% {
			filter: brightness(1.06);
		}
		49% {
			filter: brightness(0.97);
		}
		50% {
			filter: brightness(1);
		}
	}

	.chin {
		height: 52px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 0 18px;
		color: #7b776d;
	}

	.badge {
		font-size: 18px;
		letter-spacing: 0.12em;
		color: #8f8a7e;
	}
	.badge i {
		font-style: normal;
		color: #5a564e;
		margin-left: 8px;
	}

	.switch {
		display: flex;
		align-items: center;
		gap: 10px;
		background: none;
		border: 0;
		padding: 6px;
		cursor: pointer;
		color: #5f5b53;
	}
	.switch:focus-visible {
		outline: 1px dashed #8f8a7e;
		outline-offset: 2px;
	}
	.label {
		font-size: 17px;
		letter-spacing: 0.08em;
		transition: color 0.2s;
	}
	.label.on {
		color: #c9c3b4;
	}
	.track {
		position: relative;
		width: 46px;
		height: 20px;
		border-radius: 3px;
		background: #0b0a09;
		box-shadow:
			inset 0 2px 4px #000,
			0 1px 0 #2f2d29;
	}
	.knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 20px;
		height: 16px;
		border-radius: 2px;
		background: linear-gradient(#bdb7a8, #8a8578);
		box-shadow: 0 1px 2px #000;
		transition: transform 0.18s cubic-bezier(0.5, 0, 0.2, 1.4);
	}
	.knob.right {
		transform: translateX(22px);
	}

	.power {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: 'VT323', monospace;
		font-size: 16px;
		letter-spacing: 0.1em;
	}
	.led {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--fg);
		box-shadow: 0 0 6px var(--glow);
	}

	@media (max-width: 640px) {
		.monitor {
			padding: 6px 6px 0;
		}
		.overlay {
			left: 6px;
			right: 6px;
			top: 6px;
			bottom: 52px;
		}
		.content {
			padding: 22px 16px 48px;
		}
		.badge i,
		.power {
			display: none;
		}
	}
</style>
