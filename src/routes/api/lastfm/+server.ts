import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

export async function GET() {
    const res = await fetch(
        `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${env.LASTFM_USERNAME}&api_key=${env.LASTFM_API_KEY}&format=json&limit=20`
    );

    const data = await res.json();

    const tracks = data.recenttracks.track.map((track: any) => ({
        name: track.name,
        artist: track.artist['#text'],
        album: track.album['#text'],
        image: track.image[2]['#text'],
        url: track.url
    }));

    return json(tracks);
}