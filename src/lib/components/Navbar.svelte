<script lang="ts">
    import { page } from "$app/state";
</script>

<nav class="pb-4 pt-4 pl-0, pr-0">
    <ul class="flex justify-evenly gap-4">
        <a class:active={page.url.pathname === '/about-me'} href="/about-me">About Me</a>
        <a class:active={page.url.pathname === '/projects'} href="/projects">Projects</a>
        <a class:active={page.url.pathname === '/contact'} href="/contact">Contact</a>
        <a class:active={page.url.pathname === '/ramblings'} href="/ramblings">My Ramblings</a>
    </ul>
</nav>

<style>
    .active {
        background-color: var(--border);
        border-color: var(--outerborder);
        color: var(--outerborder);
    }

    a {
        border-width: 2px;
        padding: .5rem;
        padding-left: 1rem;
        padding-right: 1rem;
        outline: 1rem;
        outline-width: 2px;
        background-color: var(--bg);
        backdrop-filter: blur(5px);
        flex-direction: column;
        align-items: center;
    }

    a:hover {
        background-color: var(--border);
        border-color: var(--outerborder);
        color: var(--outerborder);
        transition-duration: .3s;
    }
</style>