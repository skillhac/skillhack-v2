import Link from "next/link";

export default function GallerySection() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/new/skydiving-freefall.jpg"
          alt="Syam Kumar in freefall on a solo skydive"
          className="gallery-main"
          style={{ objectPosition: 'center 60%' }}
          loading="lazy"
        />
      </div>
      <div className="gallery-grid">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/new/paragliding-flight.jpg"
          alt="Syam Kumar flying a paraglider"
          className="gallery-item"
          loading="lazy"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/new/mountaineering.jpg"
          alt="Syam Kumar bouldering"
          className="gallery-item"
          loading="lazy"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/new/scuba-diving.jpg"
          alt="Syam Kumar scuba diving"
          className="gallery-item"
          loading="lazy"
        />
      </div>
      <div className="gallery-bottom">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/gallery-wide-2.png"
          alt="Gallery Wide Image"
          className="gallery-wide"
          loading="lazy"
        />
      </div>
      <div className="gallery-actions text-center mt-12 mb-8 flex gap-4 justify-center">
        <Link href="/gallery">
          <button className="btn-fund">view more</button>
        </Link>
      </div>
    </section>
  );
}
