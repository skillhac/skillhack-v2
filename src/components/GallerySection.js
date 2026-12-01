export default function GallerySection() {
  const gridImages = [
    "/images/new/paragliding-flight.jpg",
    "/images/new/mountaineering.jpg",
    "/images/new/scuba-diving.jpg",
    "/images/gallery/2026-03-13 15.24.38.jpg",
    "/images/gallery/2026-03-13 15.26.39.jpg",
    "/images/gallery/468736856_18077413537582004_8244983304258252165_n.jpg",
    "/images/gallery/622224988_17992893488879149_6758278340386891342_n.jpg",
    "/images/gallery/623240702_18125911384534693_7967987714229509798_n.jpg",
    "/images/gallery/627085404_18377699149090912_2557601467035327277_n.jpg",
    "/images/gallery/636766536_18400877689180003_7659442306966175574_n.jpg",
    "/images/gallery/639781300_18359910859200869_7288374252894890410_n.jpg",
    "/images/gallery/641753021_18359910973200869_3435665573914982767_n.jpg",
    "/images/gallery/650143924_18108665173804598_7367686453680703486_n.jpg",
    "/images/gallery/IMG_20260314_134011.jpg.jpeg",
    "/images/gallery/IMG_20260314_173139.jpg.jpeg",
    "/images/gallery/IMG_20260314_192504.jpg.jpeg",
    "/images/gallery/SRE_8562 (1).JPG",
    "/images/gallery/Vanitha magazine picture  (1).jpg",
    "/images/gallery/handstand .jpg",
    "/images/gallery/picture of syam  (1).JPG",
    "/images/gallery/picture of syam (1).jpeg",
    "/images/gallery/running .jpeg",
    "/images/gallery/running .jpg",
    "/images/gallery/scuba diving .JPG",
    "/images/gallery/skating .jpg",
    "/images/gallery/skydiving .JPG",
    "/images/gallery/skydiving helmet .JPG",
    "/images/gallery/syam with his mother .jpg",
    "/images/gallery/with skydiving rig.JPG",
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
        {gridImages.map((src, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={i}
            src={src}
            alt="Syam Kumar S S"
            className="gallery-item"
            loading="lazy"
          />
        ))}
      </div>
      <div className="gallery-bottom">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/gallery-wide-2.png"
          alt="Syam Kumar S S"
          className="gallery-wide"
          loading="lazy"
        />
      </div>
    </section>
  );
}
