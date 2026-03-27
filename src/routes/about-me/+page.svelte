<script>
    import Body from "$lib/components/Body.svelte";
    import Card from "$lib/components/Card.svelte";
    import resume from '$lib/assets/Yun_Han_Resume_2026.pdf';
</script>


<div>
    <Body>
        <Card title="Hi!">
            <p>
               I'm Yun Han, you can also call me Ryan. I'm currently a Software Engineer student 
               at the Rochester Institute of Technology. I enjoy building software and websites,
               and I'm currently seeking an internship/co-op for the summer and fall of 2026.
               In my spare time, I like to discover new music and create beatmaps for the online
               rhythm game osu!.
               
            </p>
        </Card>
        <Card title="Resume">
            <iframe class="w-full min-h-70" src={resume} title="">
            </iframe>
            <p>
                Last updated: 3/26/2026
            </p>
        </Card>
        
    </Body>
</div>