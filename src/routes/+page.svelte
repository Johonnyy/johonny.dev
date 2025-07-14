<script lang="ts">
	import { slide, fade } from 'svelte/transition';
	import { onMount } from 'svelte';
	import ScrollTransition from '$lib/ScrollTransition.svelte';
	import Landing from '../components/Landing.svelte';
	import AboutMe from '../components/AboutMe.svelte';
	import ProjectsPreview from '../components/ProjectsPreview.svelte';

	let ready = false;
	onMount(() => {
		ready = true;
	});
</script>

<!-- Svelte head -->
<svelte:head>
	<title>johonny.dev</title>
	<meta name="description" content="Johonny.dev" />
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
</svelte:head>

{#if ready}
	<div class="flex flex-col justify-center items-center w-3/5 snap-y snap-mandatory">
		<div id="landing" class="snap-start overflow-hidden h-screen"><Landing /></div>
		<div id="about" class="snap-start overflow-hidden h-screen"><AboutMe /></div>
		<div id="projects" class="snap-start overflow-hidden h-screen"><ProjectsPreview /></div>
	</div>
{/if}
