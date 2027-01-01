"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

// Resizes on Sanity's own CDN instead of through /_next/image, which rejects
// the upstream on networks that resolve cdn.sanity.io to a NAT64 address.
function sanityLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  const sourceWidth = Number(url.searchParams.get("w")) || width;
  const sourceHeight = Number(url.searchParams.get("h"));
  const targetWidth = Math.min(width, sourceWidth);

  url.searchParams.set("w", String(targetWidth));
  url.searchParams.set("q", String(quality ?? 75));

  if (sourceHeight) {
    // Cropped image: keep the requested aspect ratio.
    url.searchParams.set(
      "h",
      String(Math.round((sourceHeight * targetWidth) / sourceWidth))
    );
  } else {
    // Never enlarge beyond the original.
    url.searchParams.set("fit", "max");
  }

  return url.href;
}

type SanityImageProps = Omit<ImageProps, "loader" | "src"> & { src: string };

export default function SanityImage({ alt, ...props }: SanityImageProps) {
  return <Image {...props} alt={alt} loader={sanityLoader} />;
}
