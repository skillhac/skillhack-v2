// How a place reads on one line, wherever it is listed.
// Reading order everywhere: name, place, rating with review count, distance, open months.
// Each part is dropped when the data has nothing for it, so nothing is ever invented.

export const rate = (d) => (d && d.r != null ? `${Number(d.r).toFixed(1)}${d.rc ? ` (${d.rc} reviews)` : ""}` : "");
export const away = (d) => (d && d.d != null ? `about ${Math.round(d.d)} km away` : "");
export const openm = (d) => (d && d.om ? String(d.om).trim() : "");
export const line = (...parts) => parts.filter((x) => x != null && x !== "").join(", ");

// "A", "A and B", "A, B and C"
export const joinNames = (names) => {
  const n = (names || []).filter(Boolean);
  if (n.length === 0) return "";
  if (n.length === 1) return n[0];
  return `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}`;
};
