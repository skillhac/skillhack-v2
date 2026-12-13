"use client";

import { RESP, respSlug } from "@/lib/respManifest";

// Renders a <picture> with the avif and webp widths generated into /images/resp.
// Falls back to a plain <img> when no responsive set exists for the file.
export default function RespImage({
  src,
  alt = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  className,
  style,
  loading,
  width,
  height,
  ...rest
}) {
  const slug = respSlug(src);
  const variants = RESP[slug];
  if (!variants) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        width={width}
        height={height}
        {...rest}
      />
    );
  }
  const widths = Object.keys(variants).map(Number).sort((a, b) => a - b);
  const set = (fmt) => {
    const list = widths.filter((w) => (variants[w] || []).includes(fmt));
    return list.length ? list.map((w) => `/images/resp/${slug}-${w}.${fmt} ${w}w`).join(", ") : null;
  };
  const avif = set("avif");
  const webp = set("webp");
  if (!avif && !webp) {
    return <img src={src} alt={alt} className={className} style={style} loading={loading} width={width} height={height} {...rest} />;
  }
  const webpWidths = widths.filter((w) => (variants[w] || []).includes("webp"));
  const fallback = webpWidths.length
    ? `/images/resp/${slug}-${webpWidths[webpWidths.length - 1]}.webp`
    : `/images/resp/${slug}-${widths[widths.length - 1]}.avif`;
  return (
    <picture>
      {avif ? <source type="image/avif" srcSet={avif} sizes={sizes} /> : null}
      {webp ? <source type="image/webp" srcSet={webp} sizes={sizes} /> : null}
      <img
        src={fallback}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        width={width}
        height={height}
        {...rest}
      />
    </picture>
  );
}
