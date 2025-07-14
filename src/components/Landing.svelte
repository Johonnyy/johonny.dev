<script lang="ts">
	import { slide, fade } from 'svelte/transition';
	function scrollToSection(sectionId: string) {
		const technologiesSection = document.getElementById(sectionId);
		if (technologiesSection) {
			technologiesSection.scrollIntoView({ behavior: 'smooth' });
		}
	}
</script>

<div class="flex flex-col justify-center items-center w-full h-full gap-y-6">
	<h1
		class="text-white text-6xl font-sans font-bold text-center"
		in:slide={{ duration: 500, delay: 300 }}
	>
		Hi! I'm Johnny Patino
	</h1>
	<h1
		class="text-gray-300 text-3xl font-sans font-semibold text-center"
		in:slide={{ duration: 500, delay: 900 }}
	>
		Self Taught Full Stack Developer
	</h1>
	<br />
	<button on:click={() => scrollToSection('about')} in:fade={{ duration: 2000, delay: 1000 }}>
		<img src="/downarrow.svg" alt="Description" class="h-12 animate-bounce" />
	</button>
</div>
