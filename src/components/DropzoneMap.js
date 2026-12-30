"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { DROPZONES, TUNNELS } from "@/data/dropzones";
import ExperienceForm from "@/components/ExperienceForm";
import { EXPERIENCES } from "@/data/experiences";
import EnquiryForm from "@/components/EnquiryForm";
import { rate, away, openm, line } from "@/lib/rowtext";

const km = (a, b, c, d) => {
  const r = Math.PI / 180;
  const x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
const loc = (d) => (d.t.endsWith(d.c) ? d.t : `${d.t}, ${d.c}`);
const pkey = (d) => `${d.n}|${d.t}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const BROWSE = [...new Set([...DROPZONES, ...TUNNELS].map((x) => (x.c === "United States" ? "USA" : x.c)))]
  .filter((c) => c !== "Russia" && c !== "Belarus").sort()
  .map((c) => [c, c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")]);

const ALL_COUNTRIES = ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal","New Caledonia", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar","Reunion", "Republic of the Congo", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"];

export default function DropzoneMap({ experience = "skydiving" }) {
  const other = experience !== "skydiving";
  const el = useRef(null);
  const map = useRef(null);
  const L = useRef(null);
  const layer = useRef(null);
  const geo = useRef({ c: null, s: null, lc: null, ls: null, bc: null, bs: null, loadingS: false });
  const [mode, setMode] = useState("learn");
  const [place, setPlace] = useState("");
  const [me, setMe] = useState(null);
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);
  const [hint, setHint] = useState(false);
  const [where, setWhere] = useState("");
  const [show, setShow] = useState("both");
  const [selected, setSelected] = useState([]);
  const [pickCountry, setPickCountry] = useState("");
  const [vplace, setVplace] = useState("");
  const [selKeys, setSelKeys] = useState([]);

  const [omode, setOmode] = useState("");
  const [showAll, setShowAll] = useState(false);
  useEffect(() => { setOmode(""); }, [experience]);
  const OMODES = experience === "scuba" ? [["learn", "Dive courses"], ["fun", "Dive trips"]] : [["learn", "Learn paragliding"], ["tandem", "Tandem"]];
  const places = other ? (EXPERIENCES[experience] || []).filter((d) => !omode || (d.k || []).includes(omode)) : [];
  const placesNear = useMemo(() => {
    if (!other) return [];
    const list = me ? places.map((x) => ({ ...x, d: km(me[0], me[1], x.la, x.lo) })) : places;
    return list.slice().sort((a, b) => (b.r ?? -1) - (a.r ?? -1) || (a.d ?? 1e9) - (b.d ?? 1e9));
  }, [places, me, other]);
  const chosen = useMemo(() => (other ? places.filter((d) => selKeys.includes(pkey(d))) : []), [places, selKeys, other]);
  const MAXTICK = 3;
  const toggleRow = (d) => {
    const k = pkey(d);
    setSelKeys((cur) => {
      if (cur.includes(k)) return cur.filter((x) => x !== k);
      if (cur.length >= MAXTICK) return cur;
      return [...cur, k];
    });
  };
  const dz = useMemo(() => other ? [] : DROPZONES.filter((d) => (mode === "tandem" ? d.tw : mode === "learn" ? d.lr : true)), [mode, other]);
  const near = useMemo(() => {
    if (!me || other) return null;
    const f = (a) => a.map((x) => ({ ...x, d: km(me[0], me[1], x.la, x.lo) })).sort((a, b) => a.d - b.d);
    return { t: f(TUNNELS).slice(0, mode === "tunnel" ? 6 : 3), z: f(dz).slice(0, 6) };
  }, [me, dz, mode, other]);

  const cards = useMemo(() => {
    if (!near) return [];
    const out = [];
    if (mode !== "tunnel") near.z.forEach((d) => { const i = DROPZONES.findIndex((x) => x.n === d.n); const z = DROPZONES[i] || {}; out.push({ id: `dz:${i}`, kind: "Dropzone", n: d.n, sub: line(loc(d), rate(z), away(d), openm(z)), r: z.r ?? null, rc: z.rc ?? null, d: d.d }); });
    if (mode !== "tandem") near.t.forEach((t) => { const i = TUNNELS.findIndex((x) => x.n === t.n); const z = TUNNELS[i] || {}; out.push({ id: `tn:${i}`, kind: "Wind tunnel", n: t.n, sub: line(t.c, rate(z), away(t), openm(z)), r: z.r ?? null, rc: z.rc ?? null, d: t.d }); });
    return out.sort((a, b) => (b.r ?? -1) - (a.r ?? -1));
  }, [near, mode]);

  useEffect(() => {
    let dead = false;
    import("leaflet").then((m) => {
      if (dead || map.current) return;
      L.current = m.default || m;
      const l = L.current;
      const touch = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
      map.current = l.map(el.current, { worldCopyJump: true, minZoom: 2, zoomSnap: 0.5, zoomDelta: 0.5, wheelPxPerZoomLevel: 90, scrollWheelZoom: true, touchZoom: true, doubleClickZoom: true, zoomControl: true, dragging: !touch, tap: false }).setView([25, 20], 2);
      if (touch) {
        const box = el.current;
        box.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { setHint(true); clearTimeout(window.__fmh); window.__fmh = setTimeout(() => setHint(false), 1600); } else setHint(false); }, { passive: true });
      }
      l.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        minZoom: 5,
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      }).addTo(map.current);
      layer.current = l.layerGroup().addTo(map.current);
      const paintLabels = () => {
        const z = Math.floor(map.current.getZoom());
        const g = geo.current;
        const mk = (list, group, max, minz, maxz) => {
          group.clearLayers();
          if (z < minz || z > maxz) return;
          list.filter((f) => f.properties.r < max).forEach((f) => {
            const [x, y] = f.properties.p;
            l.marker([y, x], { interactive: false, keyboard: false, zIndexOffset: -1000, icon: l.divIcon({ className: "fmap-lbl", html: `<span>${esc(f.properties.n)}</span>`, iconSize: [0, 0] }) }).addTo(group);
          });
        };
        if (g.c) mk(g.c.features, g.lc, z <= 2 ? 14 : z === 3 ? 45 : z === 4 ? 90 : 300, 2, 4);
        if (g.s) mk(g.s.features, g.ls, z === 4 ? 40 : z === 5 ? 120 : 400, 4, 7);
        if (g.bc) g.bc.setStyle(z >= 5 ? { fill: false } : { fill: true, fillColor: "#FFD313", fillOpacity: 1 });
        if (g.s) { if (z >= 4 && !map.current.hasLayer(g.bs)) g.bs.addTo(map.current); if (z < 4 && map.current.hasLayer(g.bs)) map.current.removeLayer(g.bs); }
      };
      geo.current.lc = l.layerGroup().addTo(map.current);
      geo.current.ls = l.layerGroup().addTo(map.current);
      fetch("/data/countries.json").then((r) => r.json()).then((d) => {
        if (dead || !map.current) return;
        geo.current.c = d;
        geo.current.bc = l.geoJSON(d, { interactive: false, style: { color: "#000", weight: 1.2, fill: true, fillColor: "#FFD313", fillOpacity: 1 } }).addTo(map.current);
        paintLabels();
      }).catch(() => {});
      map.current.on("zoomend", () => {
        const g = geo.current;
        if (Math.floor(map.current.getZoom()) >= 4 && !g.s && !g.loadingS) {
          g.loadingS = true;
          fetch("/data/states.json").then((r) => r.json()).then((d) => {
            if (dead || !map.current) return;
            g.s = d;
            g.bs = l.geoJSON(d, { interactive: false, style: { color: "#000", weight: 0.8, dashArray: "4 3", fill: false } });
            paintLabels();
          }).catch(() => {});
        } else paintLabels();
      });
      setReady(true);
    });
    return () => { dead = true; if (map.current) { map.current.remove(); map.current = null; } };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const l = L.current;
    layer.current.clearLayers();
    const zs = mode === "tunnel" ? [] : near ? near.z : dz;
    const ts = other || mode === "tandem" ? [] : near ? near.t : TUNNELS;
    const pin = (x, k, on) => l.marker([x.la, x.lo], { icon: l.divIcon({ className: "", html: `<span class="fmap-pin fmap-pin-${k}${on ? " fmap-pin-sel" : ""}"></span>`, iconSize: other ? [34, 34] : [20, 20] }), interactive: false, keyboard: false, zIndexOffset: on ? 900 : 0 }).addTo(layer.current);
    if (other) { places.forEach((d) => pin(d, experience === "scuba" ? "sp" : "ac", selKeys.includes(pkey(d)))); return; }
    if (show !== "tn") zs.forEach((d) => pin(d, "dz"));
    if (show !== "dz") ts.forEach((t) => pin(t, "tn"));
  }, [ready, dz, show, near, mode, other, experience, omode, selKeys]);

  const regionName = (c) => { try { return new Intl.DisplayNames(["en"], { type: "region" }).of(c); } catch { return c; } };
  const cplaces = other && pickCountry ? places.filter((d) => regionName(d.c).toLowerCase() === pickCountry.toLowerCase()) : [];
  useEffect(() => {
    if (!ready || !other || !places.length) return;
    const l = L.current;
    const pts = cplaces.length ? cplaces.map((d) => [d.la, d.lo]) : me ? [me, ...placesNear.slice(0, 3).map((d) => [d.la, d.lo])] : places.map((d) => [d.la, d.lo]);
    map.current.setMinZoom(0);
    const fit = () => { map.current.invalidateSize(); map.current.fitBounds(l.latLngBounds(pts).pad(me && !cplaces.length ? 0.3 : 0.12), { maxZoom: cplaces.length ? 8 : me ? 9 : 6, animate: false, padding: [16, 16] }); };
    fit();
    if (me && !cplaces.length) l.circleMarker(me, { radius: 8, color: "#000", fillColor: "#fff", fillOpacity: 1, weight: 3 }).addTo(layer.current);
    const t = setTimeout(fit, 400);
    return () => clearTimeout(t);
  }, [ready, other, experience, omode, me, pickCountry]);

  useEffect(() => {
    if (!ready || !me || !near) return;
    const l = L.current;
    const pts = [me, ...(mode === "tunnel" ? near.t.slice(0, 3) : near.z.slice(0, 3)).map((x) => [x.la, x.lo])];
    map.current.fitBounds(l.latLngBounds(pts).pad(0.3), { maxZoom: 9 });
    l.circleMarker(me, { radius: 8, color: "#000", fillColor: "#fff", fillOpacity: 1, weight: 3 }).addTo(layer.current);
  }, [me, ready, near, mode]);

  const search = async (e, override) => {
    if (e && e.preventDefault) e.preventDefault();
    const q = (override || place).trim();
    if (!q) return;
    setMsg("Looking…");
    const tryNom = async () => {
      const r = await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=en&q=" + encodeURIComponent(q));
      const j = await r.json();
      return j.length ? { c: [parseFloat(j[0].lat), parseFloat(j[0].lon)], n: j[0].display_name } : null;
    };
    const tryPho = async () => {
      const r = await fetch("https://photon.komoot.io/api/?limit=1&lang=en&q=" + encodeURIComponent(q));
      const j = await r.json();
      const f = j.features && j.features[0];
      return f ? { c: [f.geometry.coordinates[1], f.geometry.coordinates[0]], n: [f.properties.name, f.properties.state, f.properties.country].filter(Boolean).join(", ") } : null;
    };
    let hit = null, failed = false;
    try { hit = await tryNom(); } catch { failed = true; }
    if (!hit) { try { hit = await tryPho(); failed = false; } catch { failed = true; } }
    if (hit) { const w = hit.n.split(",").slice(0, 3).join(","); setSelKeys([]); setSelected([]); setMe(hit.c); setWhere(w); setVplace(`Searched for "${q.slice(0, 80)}", found: ${w}`); setMsg(""); }
    else setMsg(failed ? "Place search is not available now. You can still tap the pins." : "I could not find that place. Try a city and country.");
  };
  const locate = () => {
    if (!navigator.geolocation) { setMsg("Your browser cannot share a location."); return; }
    setMsg("Asking your browser…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setSelKeys([]); setSelected([]); setMe([p.coords.latitude, p.coords.longitude]); setWhere("your location"); setMsg("");
        setVplace("Used my location (city not found)");
        fetch(`https://photon.komoot.io/api/reverse?lang=en&lat=${p.coords.latitude}&lon=${p.coords.longitude}`).then((r) => r.json()).then((j) => {
          const f = j.features && j.features[0];
          const w = f ? [f.properties.city || f.properties.name, f.properties.state, f.properties.country].filter(Boolean).join(", ") : "";
          if (w) setVplace(`Used my location, nearest city (approximate): ${w}`);
        }).catch(() => {});
      },
      () => setMsg("Location was not shared. Type a place instead."),
      { timeout: 10000 }
    );
  };
  return (
    <section className={`fmap${other ? " fmap-other" : ""}${other && places.length > 60 ? " fmap-dense" : ""}`} id="map" aria-label="Find a wind tunnel and a dropzone">
      <div className="container fmap-wrap">
        <h2 className="fmap-title">{other ? (experience === "scuba" ? "Where you can scuba dive" : "Where you can paraglide") : "Find your wind tunnel and dropzone"}</h2>
        <p className="fmap-sub">Pick what you want, then type where you are. The pins show where they are. Zoom with the plus and minus buttons. On a phone you can also pinch with two fingers. On a laptop, scroll with the mouse wheel over the map to zoom.</p>
        <div className="fmap-modes" id="pick-mode" role="group" aria-label="What do you want to do?">
          {other ? OMODES.map(([k, lab]) => <button key={k} type="button" className={omode === k ? "on" : ""} aria-pressed={omode === k} onClick={() => setOmode(omode === k ? "" : k)}>{lab}</button>) : <>
          <button type="button" className={mode === "learn" ? "on" : ""} aria-pressed={mode === "learn"} onClick={() => { setMode("learn"); setShow("both"); }}>Learn to skydive</button>
          <button type="button" className={mode === "tandem" ? "on" : ""} aria-pressed={mode === "tandem"} onClick={() => { setMode("tandem"); setShow("both"); }}>Tandem</button>
          <button type="button" className={mode === "tunnel" ? "on" : ""} aria-pressed={mode === "tunnel"} onClick={() => { setMode("tunnel"); setShow("both"); }}>Wind tunnel</button></>}
        </div>
        <form className="fmap-form" onSubmit={search}>
          <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Your city and country" aria-label="Your city and country" />
          <select className="fmap-country" aria-label="Or pick your country" value={pickCountry} onChange={(e) => { const c = e.target.value; setPickCountry(c); setSelKeys([]); setSelected([]); if (c) { setPlace(c); search(null, c); } else if (other) { setMe(null); setWhere(""); setPlace(""); } }}>
            <option value="">Or pick your country (all)</option>
            {ALL_COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button type="submit">Show nearest</button>
          <button type="button" className="fmap-loc" onClick={locate}>Use my location</button>
        </form>
        {msg && <p className="fmap-msg" role="status">{msg}</p>}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
          <filter id="fmap-duo" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 -0.6  0.299 0.587 0.114 0 -0.6  0.299 0.587 0.114 0 -0.6  0 0 0 1 0" result="l" />
            <feComponentTransfer in="l" result="la"><feFuncR type="linear" slope="9" intercept="0" /><feFuncG type="linear" slope="9" intercept="0" /><feFuncB type="linear" slope="9" intercept="0" /></feComponentTransfer>
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 -1 0 0.1  1 0 -1 0 0.1  1 0 -1 0 0.1  0 0 0 1 0" result="d" />
            <feComponentTransfer in="d" result="da"><feFuncR type="linear" slope="9" intercept="0" /><feFuncG type="linear" slope="9" intercept="0" /><feFuncB type="linear" slope="9" intercept="0" /></feComponentTransfer>
            <feComposite in="la" in2="da" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="w" />
            <feColorMatrix in="w" type="matrix" values="0 0 0 0 1  -0.173 0 0 0 1  -0.925 0 0 0 1  0 0 0 0 1" />
          </filter>
        </svg>
        <div className="fmap-mapbox"><div className="fmap-map" ref={el}></div>{hint && <div className="fmap-hint">Use two fingers to move and zoom the map</div>}</div>
        <div className="fmap-key" role="group" aria-label="Map symbols">
          {/* Only the symbols that can appear on this tab: dropzones and wind tunnels on
              skydiving, the scuba symbol on scuba, the paragliding symbol on paragliding. */}
          {other ? (
            experience === "scuba" ? (
              <span className="fmap-keyitem"><span className="fmap-pin fmap-pin-sp fmap-key-sym"></span> Scuba diving</span>
            ) : (
              <span className="fmap-keyitem"><span className="fmap-pin fmap-pin-ac fmap-key-sym"></span> Paragliding</span>
            )
          ) : (
            <>
              <button type="button" disabled={mode === "tunnel"} className={show === "dz" ? "on" : ""} aria-pressed={show === "dz"} onClick={() => setShow(show === "dz" ? "both" : "dz")}><span className="fmap-pin fmap-pin-dz"></span> Dropzone</button>
              <button type="button" disabled={mode === "tandem"} className={show === "tn" ? "on" : ""} aria-pressed={show === "tn"} onClick={() => setShow(show === "tn" ? "both" : "tn")}><span className="fmap-pin fmap-pin-tn"></span> Wind tunnel</button>
              <span className="fmap-keyhint">{show === "both" ? "Tap one to show only that kind. Tap it again to show both." : "Tap it again to show both."}</span>
            </>
          )}
        </div>

        {other && (
          <div className="skydive-narrow" style={{ margin: "1.5rem auto" }}>
            <p className="fmap-note">These are places where {experience === "scuba" ? "scuba diving" : "paragliding"} is available. They are listed for information only. None of them is a partner, sponsor or affiliated centre, and none has agreed to anything with me. Pins are placed by town, so they are approximate. Check current details with each place.</p>
            {!me && <p className="fmap-small fmap-list-hint">Pick a country, type your city and press Show nearest, or press Use my location. The places appear here once I know where you are looking from.</p>}
            {me && <ul className="fmap-places">
              {placesNear.slice(0, showAll ? placesNear.length : 30).map((d) => {
                const on = selKeys.includes(pkey(d));
                return (
                  <li key={pkey(d)} className={on ? "on" : ""}>
                    <label className="fmap-row">
                      <input type="checkbox" checked={on} disabled={!on && selKeys.length >= MAXTICK} onChange={() => toggleRow(d)} />
                      <span className="fmap-row-text">
                        <b>{d.n}</b>
                        <span>{line(d.t, d.c, d.r != null ? rate(d) : null, away(d), openm(d))}</span>
                      </span>
                    </label>
                  </li>
                );
              })}
              {places.length === 0 && <li>No places match this choice yet.</li>}
            </ul>}
            {me && selKeys.length >= MAXTICK && <p className="fmap-small">Three places ticked, the most one enquiry can carry. Untick one to pick another.</p>}
            {me && placesNear.length > 30 && <p className="fmap-small">{showAll ? <button type="button" className="fmap-linkbtn" onClick={() => setShowAll(false)}>Show fewer</button> : <>Showing the nearest 30 of {placesNear.length}. <button type="button" className="fmap-linkbtn" onClick={() => setShowAll(true)}>Show all {placesNear.length}</button></>}</p>}
            </div>
        )}
        {other && chosen.length > 0 && <ExperienceForm experience={experience} chosen={chosen} />}
        {!other && (
          <section className="skydive-section" id="india-requirements">
            <div className="container skydive-narrow">
              <h2 className="skydive-heading">Requirements in India</h2>
              <p className="skydive-text">Skydiving and other air sports in India fall under the National Air Sports Guidelines issued by the Ministry of Civil Aviation. Before you jump in India:</p>
              <ul className="skydive-text india-req-list">
                <li>Register as required under the National Air Sports Guidelines.</li>
                <li>Hold a valid Aero Club of India (ACI) membership. ACI is India&apos;s National Airsport Control.</li>
                <li>Hold the right licence for what you are doing. ACI issues FAI Sporting Licences, FAI IPC licences and national skydiving licences through its online system: <a href="https://aeroclubofindia.com/airsports/skydiving-parachuting?tab=licence" target="_blank" rel="noopener noreferrer">Aero Club of India licensing page</a></li>
              </ul>
              <p className="skydive-text">Information for general guidance, sourced from the Aero Club of India. ACI has not reviewed, endorsed or approved this page, and there is no affiliation, collaboration or partnership between ACI and For Your Fear.</p>
            </div>
          </section>
        )}
        {!other && <EnquiryForm mode={mode} country={pickCountry} setCountry={setPickCountry} cards={cards} where={where} me={me} selected={selected} setSelected={setSelected} vplace={vplace} />}
        {!other && (<>
        <p className="fmap-note">
          Dropzone data: <a href="https://www.uspa.org/dzlocator" target="_blank" rel="noopener noreferrer">USPA&apos;s Drop Zone Locator</a>, the current list of USPA group member drop zones. Please check it there as well.
        </p>
        <p className="fmap-note">
          {DROPZONES.length} dropzones and {TUNNELS.length} wind tunnels so far, most in the USA and Europe, more being added. Pins are placed by town, so they are approximate. Prices are in dollars, taken from my own research in November 2026 and not rechecked on each dropzone&apos;s site, except where marked. Other currencies are converted at the November 2026 rate. Please confirm every price and date with the dropzone. Learn to skydive shows only dropzones whose own site mentions student training (such as AFF or static line). Tandem shows only where the dropzone&apos;s site mentions it. Some dropzones were found through OpenStreetMap and confirmed on their own websites. Map data from OpenStreetMap contributors. United States drop zone data is used with permission from USPA, the United States Parachute Association. Their Find a Drop Zone locator is at uspa.org/dzlocator.
        </p>
        </>)}
        {other && (
        <p className="fmap-note">
          {experience === "scuba"
            ? `${EXPERIENCES.scuba.length} dive centres and dive sites so far, more being added. They are places where scuba diving is available, listed for information only: none is a partner, sponsor or affiliated centre, and none has agreed to anything with me. Pins are placed by town, so they are approximate. Dive courses shows only places whose own site mentions courses, certification or training. Dive trips shows only places that mention trips, fun dives, liveaboards or boat diving. Some places were found through OpenStreetMap and confirmed on their own websites. Please confirm every price and date with the place itself. Map data from OpenStreetMap contributors.`
            : `${EXPERIENCES.paragliding.length} paragliding schools and flying sites so far, more being added. They are places where paragliding is available, listed for information only: none is a partner, sponsor or affiliated centre, and none has agreed to anything with me. Pins are placed by town, so they are approximate. Learn paragliding shows only places whose own site mentions courses, training or instruction. Tandem shows only places that mention tandem or passenger flights. Some places were found through OpenStreetMap and confirmed on their own websites. Please confirm every price and date with the place itself. Map data from OpenStreetMap contributors.`}
        </p>
        )}
        <p className="fmap-note">
          Browse by country:{" "}
          {BROWSE.map(([c, sl], i) => (
            <span key={sl}>{i ? ", " : ""}<a href={`/skydive/${sl}/`}>{c}</a></span>
          ))}
        </p>
      </div>
    </section>
  );
              }
