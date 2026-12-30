import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

interface SiteImageProps {
  filename: string;
  alt: string;
  aspectClass: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
}

export function SiteImage({
  filename,
  alt,
  aspectClass,
  sizes = "100vw",
  priority = false,
  className = "",
  objectPosition = "object-center",
}: SiteImageProps) {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const primaryExists = fs.existsSync(path.join(imagesDir, filename));

  if (primaryExists) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-none bg-pistachio ${aspectClass} ${className}`}
      >
        <Image
          src={`/images/${encodeURIComponent(filename)}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${objectPosition}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-none border border-olive/15 bg-pistachio ${aspectClass} ${className}`}
    >
      <span className="px-3 py-1 text-xs font-medium tracking-wide text-olive/75">
        {filename}
      </span>
    </div>
  );
}
