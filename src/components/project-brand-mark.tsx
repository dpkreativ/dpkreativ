import Image from "next/image";

const PLACEHOLDER_BRAND_ICON = "/images/brand-logos/kreativ-icon.svg";

type BrandMark = {
  image: string;
  title: string;
  width: number;
  height: number;
  invertInDarkMode?: boolean;
};

type ProjectBrandMarkProps = {
  brand?: BrandMark | null;
  fallback: string;
  className?: string;
  imageClassName?: string;
};

const MAX_BRAND_MARK_PX = 48;

function scaleBrandDimensions(width: number, height: number) {
  const longestSide = Math.max(width, height, 1);
  if (longestSide <= MAX_BRAND_MARK_PX) {
    return { width, height };
  }

  const ratio = MAX_BRAND_MARK_PX / longestSide;
  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
}

export default function ProjectBrandMark({
  brand,
  fallback,
  className = "h-12 w-12",
  imageClassName = "max-h-full w-auto object-contain",
}: ProjectBrandMarkProps) {
  const label = brand?.title ?? fallback;
  const scaled = brand ? scaleBrandDimensions(brand.width, brand.height) : null;

  return (
    <div
      className={`shrink-0 flex items-center justify-center overflow-hidden border border-black/10 p-2 dark:border-white/15 ${className}`}
    >
      {brand && scaled ? (
        <Image
          src={brand.image}
          alt={`${brand.title} logo`}
          width={scaled.width}
          height={scaled.height}
          className={`${imageClassName} ${brand.invertInDarkMode ? "dark:invert" : ""}`}
        />
      ) : (
        <Image
          src={PLACEHOLDER_BRAND_ICON}
          alt={`${label} placeholder logo`}
          width={MAX_BRAND_MARK_PX}
          height={MAX_BRAND_MARK_PX}
          className={`${imageClassName} dark:invert`}
        />
      )}
    </div>
  );
}
