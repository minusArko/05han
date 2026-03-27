<script lang="ts">
    import { onMount } from "svelte";

    type track = {
        name: string;
        artist: string;
        album: string;
        url: string;
        image: string;
    }

    let tracks = $state<track[]>([]);

    onMount(async () => {
        const res = await fetch("/api/lastfm");
        tracks = await res.json();
    })

</script>

<div>
    <h1>Recently listened to:</h1>
    <div class="overflow-y-auto w-2xs flex flex-col items-stretch
    h-[40vh]" onwheel={(e) => e.stopPropagation()}>
        <ul>
            {#each tracks as track}
                <li>
                    <a class="flex flex-row items-center p-1"
                        href={track.url} target="_blank" rel="noopener noreferrer">
                        <img  class="max-w-20 pr-1" src={track.image} alt={track.name} />
                        <div class="text-lg mb-1">
                            <h1>{track.artist} - {track.name}</h1>
                            <h2>Album: {track.album}</h2>
                        </div>
                    </a>
                    <hr class="mr-1 ml-1"/>
                </li>
            {/each}
        </ul>
    </div>
</div>


<style>
    .overflow-y-auto {
        border-width: 2px;
        border-color: var(--border);
        background-color: var(--bg);
        backdrop-filter: blur(5px);
    }

</style>