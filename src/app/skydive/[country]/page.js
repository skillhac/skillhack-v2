import Link from "next/link";
import { notFound } from "next/navigation";
import { seo } from "@/lib/seo";
import Footer from "@/components/Footer";
import { DROPZONES, TUNNELS } from "@/data/dropzones";

const SKIP = ["Russia", "Belarus"];
const norm = (c) => (c === "United States" ? "USA" : c);
const slug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const COUNTRIES = [...new Set([...DROPZONES, ...TUNNELS].map((x) => norm(x.c)))].filter((c) => !SKIP.includes(c)).sort();
const longName = (c) => (c === "USA" ? "the USA" : c === "UAE" ? "the United Arab Emirates" : c === "United Kingdom" ? "the United Kingdom" : c === "Netherlands" ? "the Netherlands" : c === "Philippines" ? "the Philippines" : c);

export const dynamicParams = false;
export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: slug(c) }));
}

function find(params) {
  return COUNTRIES.find((c) => slug(c) === params.country);
}

export async function generateMetadata({ params }) {
  const c = find(await params);
  if (!c) return {};
  const n = DROPZONES.filter((d) => norm(d.c) === c).length;
  const t = TUNNELS.filter((x) => norm(x.c) === c).length;
  return seo({
    title: `Skydiving and wind tunnels in ${longName(c)} | Skillhac`,
    description: `${n} dropzone${n === 1 ? "" : "s"} and ${t} wind tunnel${t === 1 ? "" : "s"} in ${longName(c)}, each linked to its own website. Find the nearest and send an enquiry. Not a booking.`,
    path: `/skydive/${slug(c)}/`,
  });
}

export default async function CountryPage({ params }) {
  const c = find(await params);
  if (!c) notFound();
  const dz = DROPZONES.filter((d) => norm(d.c) === c).sort((a, b) => a.n.localeCompare(b.n));
  const tn = TUNNELS.filter((x) => norm(x.c) === c).sort((a, b) => a.n.localeCompare(b.n));
  return (
    <div className="skydive-page">
      <main>
        <section className="skydive-section" style={{ paddingTop: "8rem" }}>
          <div className="container skydive-narrow">
            <p className="skydive-text"><Link href="/skydive/#map">Back to the map</Link></p>
            <h1 className="skydive-heading">Skydiving and wind tunnels in {longName(c)}</h1>
            <p className="skydive-text">
              These are the dropzones and wind tunnels we know of in {longName(c)}. Each one links to its own website, which is where
              you should check prices, dates and what they offer. Locations are by town and approximate. We are not instructors or booking
              agents, and a listing is not an endorsement.
            </p>
            {dz.length > 0 && (
              <>
                <h2 className="skydive-heading">Dropzones ({dz.length})</h2>
                <ul className="skydive-list">
                  {dz.map((d) => (
                    <li key={d.n}>
                      <strong>{d.u ? <a href={d.u} target="_blank" rel="noopener">{d.n}</a> : d.n}</strong>
                      {d.t ? `, ${d.t}` : ""}. {d.tw ? "Tandem mentioned on their site." : "Tandem: check their site."} {d.lr ? "Student training mentioned on their site." : ""}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {tn.length > 0 && (
              <>
                <h2 className="skydive-heading">Wind tunnels ({tn.length})</h2>
                <ul className="skydive-list">
                  {tn.map((x) => (
                    <li key={x.n}><strong>{x.u ? <a href={x.u} target="_blank" rel="noopener">{x.n}</a> : x.n}</strong></li>
                  ))}
                </ul>
              </>
            )}
            <p className="skydive-text" style={{ fontSize: ".85rem", marginTop: ".8rem" }}>
              United States drop zone data is used with permission from{" "}
              <a href="https://www.uspa.org/dzlocator" target="_blank" rel="noopener">USPA, the United States Parachute Association</a>. Their Find a Drop Zone locator is at uspa.org/dzlocator.
            </p>
            <p className="skydive-text">
              Want us to pass your details to one of them? <Link href="/skydive/#map">Pick it on the map</Link> and send an enquiry. It is an
              enquiry only, not a booking.
            </p>
            <p className="skydive-text"><Link href="/skydive/">Back to all countries and the full map</Link></p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
