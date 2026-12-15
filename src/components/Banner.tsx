import Link from "next/link";
import siteConfig from "@/content/site-config.json";

export default function Banner() {
  const banner = (siteConfig as any).banner;
  if (!banner?.enabled || !banner?.text) return null;

  return (
    <div className="bg-[#FF9F0A] text-black text-center text-sm font-semibold py-2 px-4">
      <span>{banner.text}</span>
      {banner.link && (
        <Link href={banner.link} className="ml-2 underline font-semibold tracking-[-0.03em] hover:no-underline">
          {banner.linkText || "Saiba mais"}
        </Link>
      )}
    </div>
  );
}