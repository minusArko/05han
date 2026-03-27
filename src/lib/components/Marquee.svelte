<script lang="ts">
    let { badges }: { badges: string[]} = $props();
</script>

<div class="overflow-hidden w-0 min-w-full mt-4">
    <div class="flex w-max animate-marquee">
        {#each [...badges, ...badges] as badge}
            <img alt={badge} src={badge}/>
        {/each}
    </div>
</div>

<style>
    @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
    }
    .animate-marquee {
        animation: marquee linear 3s infinite;
    }
    
    /* .overflow-hidden {
        border-width: 2px;
        border-color: var(--border);
    } */

    
</style>