import fs from "node:fs";
import path from "node:path";
import { SITE } from "@/data/site";

export function BrandLogo({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const svgExists = fs.existsSync(
    path.join(process.cwd(), "public", "images", "skinhaus-logo.svg")
  );
  const pngExists = fs.existsSync(
    path.join(process.cwd(), "public", "images", "skinhaus-logo.png")
  );

  if (svgExists || pngExists) {
    const src = svgExists
      ? "/images/skinhaus-logo.svg"
      : "/images/skinhaus-logo.png";
    return (
      <img
        src={src}
        alt={SITE.name}
        className="h-10 w-auto object-contain"
      />
    );
  }

  const titleColor = variant === "dark" ? "text-white" : "text-olive";
  const subColor = variant === "dark" ? "text-pistachio" : "text-olive/75";

  return (
    <div className="flex flex-col leading-none">
      <span
        className={`font-display text-2xl sm:text-[26px] font-medium tracking-[0.06em] ${titleColor}`}
      >
        SKINHAUS
      </span>
      <span
        className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.26em] ${subColor}`}
      >
        STOCKPORT
      </span>
    </div>
  );
}
