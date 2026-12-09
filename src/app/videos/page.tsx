import { client } from "@/lib/sanity";
import { videosQuery } from "@/lib/queries";

export default async function VideosPage() {
  const videos = await client.fetch(videosQuery);

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-4xl font-black text-white mb-12">Vídeos</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video: any) => (
            <div key={video._id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition">
              <div className="aspect-video bg-zinc-800">
                <iframe
                  src={video.url.replace("watch?v=", "embed/")}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4">
                <span className="text-xs text-yellow-400 font-bold uppercase">{video.category}</span>
                <h3 className="text-lg font-bold text-white mt-1">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
