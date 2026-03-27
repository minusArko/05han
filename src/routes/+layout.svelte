<script lang="ts">
  import './layout.css';
  import favicon from '$lib/assets/favicon.png';
    import Background from '$lib/components/Background.svelte';
    import { page } from '$app/state';
    import { fade } from 'svelte/transition';
    import Tracks from '$lib/components/Tracks.svelte';
  let { children } = $props();
  let isDark = $state(true);

  function toggleTheme() {
    isDark = !isDark;
    document.body.classList.toggle('light', !isDark);
    window.dispatchEvent(new CustomEvent('themechange'));
  }
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<svelte:body onpointerdown={(e) => {
  if ((e.target as Element).closest('button, a, input, li, select')) {
    e.stopPropagation();
  }
}}/>

<Background />

<div class="absolute bottom-4 right-4">
  <Tracks/>
</div>

<button class="absolute top-4 right-4" onclick={toggleTheme}>
  {isDark ? 'Light Mode' : 'Dark Mode'}
</button>

<main class="relative z-10 mx-auto px-6 w-full max-w-4xl max-h-lvh">
    {@render children()}
</main>
