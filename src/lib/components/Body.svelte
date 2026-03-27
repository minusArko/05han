<script lang="ts">
    import Content from "./Content.svelte";
    import Navbar from "./Navbar.svelte";
    import Marquee from "./Marquee.svelte";
    import button169 from "$lib/assets/button169.png";
    import touhou from "$lib/assets/2hu.gif";
    import webpassion from "$lib/assets/webpassion.gif";
    import minecraft from "$lib/assets/minecraft.gif";
    import beyes from "$lib/assets/beyes.gif";
    import ninetyeight from "$lib/assets/98.gif";
    import cogs from "$lib/assets/cogs.gif";
    import escp from "$lib/assets/e-scp.gif";
    import hello from "$lib/assets/hello.gif";
    import blackspace from "$lib/assets/blackspace.png";
    import whitespace from "$lib/assets/whitespace.png";

    let { children } = $props();
</script>


<div class="flex flex-col items-stretch mx-auto w-fit">
    <Navbar>
    </Navbar>
    <Content>
        {@render children()}
    </Content>
    <Marquee badges={[button169, touhou, minecraft, beyes, ninetyeight,
    cogs, escp, hello, blackspace, whitespace
    ]}/>
</div>

<style>

</style>