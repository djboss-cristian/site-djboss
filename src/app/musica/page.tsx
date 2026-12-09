import { client } from "@/lib/sanity";
import { tracksQuery } from "@/lib/queries";

export default async function MusicaPage() {
  const tracks = await client.fetch(tracksQuery);

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-4xl font-black text-white mb-12">Música</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tracks.map((track: any) => (
            <div key={track._id} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition">
              <div className="aspect-square bg-zinc-800 rounded-xl mb-4 overflow-hidden">
                {track.coverUrl && (
                  <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
                )}
              </div>
              <h3 className="text-lg font-bold text-white">{track.title}</h3>
              <p className="text-sm text-white/50 mb-4">
                {new Date(track.releaseDate).toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}
              </p>
              <div className="flex gap-2">
                {track.spotifyUrl && (
                  <a href={track.spotifyUrl} target="_blank" className="text-xs font-bold text-green-400 hover:text-green-300">
                    Spotify
                  </a>
                )}
                {track.youtubeUrl && (
                  <a href={track.youtubeUrl} target="_blank" className="text-xs font-bold text-red-400 hover:text-red-300">
                    YouTube
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
