// Single entry point for the provider directory.
// Rows are merged, verified records in the live build's shape:
//   n name, c country, t town, la/lo coordinates, u website, p price note,
//   vf verified, lr/lw flags, tw tandem, r/rc rating, tl, em, ph, nt note, om open months
// Keep one file per activity so a new batch is a file, not an edit.
import { DROPZONES } from "./dropzones";
import { WINDTUNNELS } from "./windtunnels";
import { PARAGLIDING } from "./paragliding";

export { DROPZONES, WINDTUNNELS, PARAGLIDING };
export const TUNNELS = WINDTUNNELS;

// The published country list. Written out rather than derived, because a derived
// slug drifts the moment a country name is spelled differently, and this list is
// what the live site already serves. Add a slug here only when its page is meant
// to go public.
export const SLUGS = [
  "albania",
  "angola",
  "argentina",
  "australia",
  "austria",
  "bahrain",
  "belgium",
  "belize",
  "brazil",
  "bulgaria",
  "canada",
  "chile",
  "china",
  "colombia",
  "costa-rica",
  "croatia",
  "cuba",
  "czech-republic",
  "denmark",
  "egypt",
  "estonia",
  "finland",
  "france",
  "germany",
  "greece",
  "guadeloupe",
  "guam",
  "guatemala",
  "hungary",
  "india",
  "indonesia",
  "iran",
  "ireland",
  "israel",
  "italy",
  "japan",
  "jersey",
  "kazakhstan",
  "kenya",
  "kuwait",
  "latvia",
  "lithuania",
  "malaysia",
  "mauritius",
  "mexico",
  "moldova",
  "monaco",
  "morocco",
  "mozambique",
  "myanmar",
  "namibia",
  "nepal",
  "netherlands",
  "new-zealand",
  "norway",
  "pakistan",
  "panama",
  "paraguay",
  "peru",
  "philippines",
  "poland",
  "portugal",
  "puerto-rico",
  "qatar",
  "romania",
  "saudi-arabia",
  "senegal",
  "serbia",
  "singapore",
  "slovakia",
  "slovenia",
  "south-africa",
  "south-korea",
  "spain",
  "sri-lanka",
  "sweden",
  "switzerland",
  "taiwan",
  "tanzania",
  "thailand",
  "turkey",
  "uganda",
  "ukraine",
  "united-arab-emirates",
  "united-kingdom",
  "uruguay",
  "usa",
  "venezuela",
  "vietnam",
  "zambia"
];

const norm = (c) => (c === "United States" ? "USA" : c);
export const slugOf = (c) =>
  norm(c).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const COUNTRIES = [...new Set([...DROPZONES, ...TUNNELS].map((x) => norm(x.c)))]
  .filter((c) => SLUGS.includes(slugOf(c)))
  .sort();
