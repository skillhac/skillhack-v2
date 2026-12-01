export default function GallerySection() {
  const gridImages = [
    { src: "/images/new/paragliding-flight.jpg", alt: "Syam Kumar S S paragliding over the hills" },
    { src: "/images/new/mountaineering.jpg", alt: "Syam Kumar S S climbing a rock face" },
    { src: "/images/new/scuba-diving.jpg", alt: "Syam Kumar S S scuba diving underwater" },
    { src: "/images/gallery/2026-03-13 15.24.38.jpg", alt: "Syam Kumar S S in riding gear silhouetted against the sky" },
    { src: "/images/gallery/2026-03-13 15.26.39.jpg", alt: "Syam Kumar S S doing a full split during martial arts training" },
    { src: "/images/gallery/468736856_18077413537582004_8244983304258252165_n.jpg", alt: "Syam Kumar S S standing on a mountain summit" },
    { src: "/images/gallery/622224988_17992893488879149_6758278340386891342_n.jpg", alt: "Syam Kumar S S walking through a mountain meadow" },
    { src: "/images/gallery/623240702_18125911384534693_7967987714229509798_n.jpg", alt: "Studio portrait of Syam Kumar S S" },
    { src: "/images/gallery/627085404_18377699149090912_2557601467035327277_n.jpg", alt: "Fitness portrait of Syam Kumar S S" },
    { src: "/images/gallery/636766536_18400877689180003_7659442306966175574_n.jpg", alt: "Syam Kumar S S playing football" },
    { src: "/images/gallery/639781300_18359910859200869_7288374252894890410_n.jpg", alt: "Syam Kumar S S in a skydiving helmet against a blue sky" },
    { src: "/images/gallery/641753021_18359910973200869_3435665573914982767_n.jpg", alt: "Syam Kumar S S looking up at the sky in a helmet" },
    { src: "/images/gallery/650143924_18108665173804598_7367686453680703486_n.jpg", alt: "Syam Kumar S S smiling" },
    { src: "/images/gallery/IMG_20260314_134011.jpg.jpeg", alt: "Syam Kumar S S with a friend" },
    { src: "/images/gallery/IMG_20260314_173139.jpg.jpeg", alt: "Syam Kumar S S with family" },
    { src: "/images/gallery/IMG_20260314_192504.jpg.jpeg", alt: "Syam Kumar S S with a friend" },
    { src: "/images/gallery/SRE_8562 (1).JPG", alt: "Syam Kumar S S celebrating outdoors after a jump" },
    { src: "/images/gallery/Vanitha magazine picture  (1).jpg", alt: "Syam Kumar S S with his bicycle, featured in Vanitha magazine" },
    { src: "/images/gallery/handstand .jpg", alt: "Syam Kumar S S holding a handstand" },
    { src: "/images/gallery/picture of syam  (1).JPG", alt: "Syam Kumar S S by the sea" },
    { src: "/images/gallery/picture of syam (1).jpeg", alt: "Syam Kumar S S boarding a small aircraft" },
    { src: "/images/gallery/running .jpeg", alt: "Syam Kumar S S sprinting on a football pitch" },
    { src: "/images/gallery/running .jpg", alt: "Syam Kumar S S running on a track at dusk" },
    { src: "/images/gallery/scuba diving .JPG", alt: "Syam Kumar S S scuba diving" },
    { src: "/images/gallery/skating .jpg", alt: "Syam Kumar S S skateboarding" },
    { src: "/images/gallery/skydiving .JPG", alt: "Syam Kumar S S in freefall" },
    { src: "/images/gallery/skydiving helmet .JPG", alt: "Syam Kumar S S walking with his skydiving helmet" },
    { src: "/images/gallery/syam with his mother .jpg", alt: "Syam Kumar S S with his mother" },
    { src: "/images/gallery/with skydiving rig.JPG", alt: "Syam Kumar S S wearing a skydiving rig" },
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/new/skydiving-freefall.jpg"
          alt="Syam Kumar S S in freefall on a solo skydive"
          className="gallery-main"
          style={{ objectPosition: 'center 30%' }}
          loading="lazy"
        />
      </div>
      <div className="gallery-stack">
        {gridImages.map((img, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={i}
            src={img.src}
            alt={img.alt}
            className="gallery-item"
            loading="lazy"
          />
        ))}
      </div>
      <div className="gallery-bottom">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/gallery-wide-2.webp"
          alt="Syam Kumar S S walking on his prosthetic leg"
          className="gallery-wide"
          loading="lazy"
        />
      </div>
    </section>
  );
}
