<script>
    let { children } = $props();
    import { page } from '$app/state';
    import { fade } from 'svelte/transition';

</script>

<div>
    <div id="content-body" class="justify-center w-0 min-w-full p-2 
    h-[75vh] overflow-y-auto" onwheel={(e) => e.stopPropagation()}>
        <div class="">
            {@render children()}
        </div>
    </div>
</div>

<style>
    #content-body {
        border-width: 2px;
        outline-width: 2px;
        overflow-x: hidden;
        background-color: var(--bg);
        backdrop-filter: blur(5px);
    }
</style>

