<script lang="ts">
    let { title, children } = $props();
</script>

<div>
    <h1>
        {title}
    </h1>
    <div>
        {@render children()}
    </div>
    <hr class="color-[var(--text)] mt-4 mb-4"/>
</div>

<style>

</style>
