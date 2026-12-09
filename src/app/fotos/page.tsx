import { client } from "@/lib/sanity";
import { galleriesQuery } from "@/lib/queries";

export default async function FotosPage() {
  const galleries = await client.fetch(galleriesQuery);

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-4xl font-black text-white mb-12">Fotos</h1>
        {galleries.map((gallery: any) => (
          <div key={gallery._id} className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">{gallery.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.photos?.map((url: string, i: number) => (
                <div key={i} className="aspect-square bg-zinc-800 rounded-lg overflow-hidden">
                  <img src={url} alt={`${gallery.title} - ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
