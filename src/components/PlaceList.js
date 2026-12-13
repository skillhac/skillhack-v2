"use client";

import { DROPZONES, TUNNELS } from "@/data/dropzones";
import { EXPERIENCES } from "@/data/experiences";

// The text directory under the map, in live's format:
// <li><strong><a>Name</a></strong>, Town, Country.</li>
function Rows({ rows }) {
  return (
    <ul className="skydive-list">
      {rows.map((d, i) => (
        <li key={`${d.n}-${i}`}>
          <strong>
            {d.u ? (
              <a href={d.u} target="_blank" rel="noopener noreferrer">
                {d.n}
              </a>
            ) : (
              d.n
            )}
          </strong>
          {d.t ? `, ${d.t}` : ""}, {d.c}.
        </li>
      ))}
    </ul>
  );
}

export default function PlaceList({ experience = "skydiving" }) {
  if (experience !== "skydiving") {
    const places = EXPERIENCES[experience] || [];
    return (
      <section className="container skydive-narrow">
        <h3 className="fmap-cards-title">
          {experience === "scuba" ? "Places to dive" : "Places to fly"} ({places.length})
        </h3>
        <Rows rows={places} />
      </section>
    );
  }
  return (
    <section className="container skydive-narrow">
      <h3 className="fmap-cards-title">Dropzones ({DROPZONES.length})</h3>
      <Rows rows={DROPZONES} />
      <h3 className="fmap-cards-title">Wind tunnels ({TUNNELS.length})</h3>
      <Rows rows={TUNNELS} />
    </section>
  );
}
