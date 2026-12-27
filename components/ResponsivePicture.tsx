import type { ImgHTMLAttributes } from "react";

export function buildSrcSet(
  basePath: string,
  widths: readonly number[],
  ext: "avif" | "webp",
) {
  return widths.map((w) => `${basePath}-${w}w.${ext} ${w}w`).join(", ");
}

type ResponsivePictureProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "sizes" | "width" | "height" | "alt"
> & {
  basePath: string;
  widths: readonly number[];
  fallbackWidth: number;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  pictureClassName?: string;
};

/** Renders AVIF-first `<picture>` with WebP fallback, responsive srcset/sizes, and explicit dimensions. */
export function ResponsivePicture({
  basePath,
  widths,
  fallbackWidth,
  sizes,
  width,
  height,
  alt,
  pictureClassName,
  loading = "lazy",
  decoding = "async",
  ...imgProps
}: ResponsivePictureProps) {
  const webpSrcSet = buildSrcSet(basePath, widths, "webp");

  return (
    <picture className={pictureClassName}>
      <source
        type="image/avif"
        srcSet={buildSrcSet(basePath, widths, "avif")}
        sizes={sizes}
      />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        {...imgProps}
        src={`${basePath}-${fallbackWidth}w.webp`}
        srcSet={webpSrcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
      />
    </picture>
  );
}
