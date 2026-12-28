<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head><title>{page.status} — johonny.dev</title></svelte:head>

<div class="err">
	<p class="dim">johnny@umd:~$ cd {page.url.pathname}</p>
	<p class="big vt glow">{page.status}</p>
	<p>bash: cd: {page.url.pathname}: {page.error?.message ?? 'No such file or directory'}</p>
	<p><a href={resolve('/')}>cd ~</a><span class="cursor"></span></p>
</div>

<style>
	.err {
		padding-top: 12vh;
	}
	.big {
		font-size: 120px;
		line-height: 1;
		margin: 10px 0;
	}
	a {
		text-decoration: none;
		border-bottom: 1px solid var(--dim);
		margin-right: 6px;
	}
	a:hover {
		background: var(--fg);
		color: var(--bg);
	}
</style>
