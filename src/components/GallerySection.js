import RespImage from "@/components/RespImage";

export default function GallerySection() {
  const gridImages = [
    { src: "/images/new/paragliding-flight.webp", w: 1600, h: 900, alt: "Syam Kumar S S paragliding over the hills" },
    { src: "/images/new/mountaineering.webp", w: 1600, h: 1068, alt: "Syam Kumar S S climbing a rock face" },
    { src: "/images/new/scuba-diving.webp", w: 1575, h: 1800, alt: "Syam Kumar S S scuba diving underwater" },
    { src: "/images/gallery/2026-03-13 15.26.39.jpg", w: 1243, h: 706, alt: "Syam Kumar S S doing a full split during martial arts training" },
    { src: "/images/gallery/468736856_18077413537582004_8244983304258252165_n.webp", w: 1080, h: 1349, alt: "Syam Kumar S S standing on a mountain summit" },
    { src: "/images/gallery/622224988_17992893488879149_6758278340386891342_n.webp", w: 1080, h: 1350, alt: "Syam Kumar S S walking through a mountain meadow" },
    { src: "/images/gallery/623240702_18125911384534693_7967987714229509798_n.webp", w: 1080, h: 1350, alt: "Studio portrait of Syam Kumar S S" },
    { src: "/images/gallery/627085404_18377699149090912_2557601467035327277_n.webp", w: 864, h: 1080, alt: "Fitness portrait of Syam Kumar S S" },
    { src: "/images/gallery/636766536_18400877689180003_7659442306966175574_n.webp", w: 1080, h: 1080, alt: "Syam Kumar S S playing football" },
    { src: "/images/gallery/SRE_8562 (1).webp", w: 1600, h: 1920, alt: "Syam Kumar S S celebrating outdoors after a jump" },
    { src: "/images/gallery/Vanitha magazine picture  (1).webp", w: 1600, h: 1200, alt: "Syam Kumar S S with his bicycle, featured in Vanitha magazine" },
    { src: "/images/gallery/handstand .webp", w: 1080, h: 1920, alt: "Syam Kumar S S holding a handstand" },
    { src: "/images/gallery/picture-of-syam-by-the-sea.webp", w: 1236, h: 1920, alt: "Syam Kumar S S by the sea" },
    { src: "/images/gallery/picture of syam (1).webp", w: 1080, h: 1818, alt: "Syam Kumar S S boarding a small aircraft" },
    { src: "/images/gallery/running .webp", w: 1920, h: 1080, alt: "Syam Kumar S S sprinting on a football pitch" },
    { src: "/images/gallery/scuba-diving-gallery.webp", w: 1600, h: 1400, alt: "Syam Kumar S S scuba diving" },
    { src: "/images/gallery/skating .webp", w: 855, h: 1280, alt: "Syam Kumar S S skateboarding" },
    { src: "/images/gallery/syam with his mother .webp", w: 1080, h: 1252, alt: "Syam Kumar S S with his mother" },
    { src: "/images/gallery/with skydiving rig.webp", w: 1280, h: 720, alt: "Syam Kumar S S wearing a skydiving rig" },
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <RespImage
          src="/images/new/skydiving-freefall.webp"
          alt="Syam Kumar S S in freefall on a solo skydive"
          className="gallery-main"
          sizes="(max-width: 768px) 100vw, 1440px"
          style={{ objectPosition: 'center 30%' }}
          loading="lazy"
        />
      </div>
      <div className="gallery-stack">
        {gridImages.map((img, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <RespImage
            key={i}
            src={img.src}
            alt={img.alt}
            className="gallery-item"
            width={img.w}
            height={img.h}
            style={{ flex: `${(img.w / img.h).toFixed(4)} 1 ${Math.round((img.w / img.h) * 260)}px`, aspectRatio: `${img.w} / ${img.h}` }}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading="lazy"
          />
        ))}
      </div>
      <div className="gallery-bottom">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <RespImage
          src="/images/gallery-wide-2.webp"
          alt="Syam Kumar S S walking on his prosthetic leg"
          className="gallery-wide"
          sizes="(max-width: 768px) 100vw, 1440px"
          loading="lazy"
        />
      </div>
    </section>
  );
}
