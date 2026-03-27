<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { ParticleBackground } from "$lib/assets/backgrounds/ParticleBackground";
  import type { ThreeBG } from "$lib/assets/backgrounds/ThreeBg";
  import { Icosahedron } from "$lib/assets/backgrounds/Icosahedron";
  import { IcosahedronNoise } from "$lib/assets/backgrounds/IcosahedronNoise";

  let canvas : HTMLCanvasElement;
  let bg : ThreeBG | null = null;
  
  const backgrounds : (new (canvas : HTMLCanvasElement) => ThreeBG)[] = [
    Icosahedron, ParticleBackground
  ]
  

  onMount(() => {
    const RandomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)]
    bg = new RandomBg(canvas)});
  onDestroy(() => bg?.destroy());
</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
</style>
