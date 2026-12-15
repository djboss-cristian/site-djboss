"use client";

export default function SpotifyEmbed({ url }: { url?: string }) {
  if (!url || url.includes("example")) {
    return (
      <div className="aspect-video bg-zinc-900 rounded-3xl border border-white/[0.1] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-4xl mb-2" aria-hidden="true">🎵</div>
          <p className="text-white/40 text-sm">
            Adicione o link de embed do Spotify em <code className="text-[#FF9F0A]">content/tracks.json</code> ou <code className="text-[#FF9F0A]">content/release.json</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video rounded-3xl overflow-hidden border border-white/[0.1] bg-black">
      <iframe
        src={url}
        width="100%"
        height="352"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title="Spotify player"
      />
    </div>
  );
}