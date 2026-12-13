"use client";

import { useEffect, useRef, useState } from "react";

const GAP = 12;
const TARGET = 280;   // the height a row aims for
const MAXH = 400;     // a row is never stretched taller than this

// Justified rows computed from the photos' own shapes: every row fills the width,
// every photo in a row shares one height, and nothing is cropped.
export default function GalleryGrid({ images }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => {
      const cs = getComputedStyle(el);
      const pad = parseFloat(cs.paddingLeft || 0) + parseFloat(cs.paddingRight || 0);
      setWidth(Math.round(el.clientWidth - pad));
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rows = [];
  if (width > 200) {
    let i = 0;
    while (i < images.length) {
      let n = 0, sum = 0, h = Infinity;
      while (i + n < images.length) {
        const r = images[i + n].w / images[i + n].h;
        const nextSum = sum + r;
        const nextH = (width - GAP * n) / nextSum;
        sum = nextSum; n++; h = nextH;
        if (nextH <= TARGET) break;
      }
      const height = Math.round(Math.min(h, MAXH));
      const items = images.slice(i, i + n);
      const widths = items.map((im) => Math.round((im.w / im.h) * height));
      if (h <= MAXH) {
        // land exactly on the container's right edge
        const used = widths.reduce((a, b) => a + b, 0) + GAP * (items.length - 1);
        widths[widths.length - 1] += width - used;
      }
      rows.push({ items, height, widths });
      i += n;
    }
  }

  return (
    <div className="gallery-rows" ref={ref}>
      {rows.map((row, ri) => (
        <div className="gallery-row" key={ri}>
          {row.items.map((img, k) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={row.widths[k]}
              height={row.height}
              loading="lazy"
              style={{ width: row.widths[k], height: row.height }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
