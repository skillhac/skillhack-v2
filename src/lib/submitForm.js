// Sends a booking form to Web3Forms in the background so the visitor stays on the site.
// Resolves { ok: true } on success, { ok: false } on any failure (network, timeout, server error).
export const CONTACT_EMAIL = "skillhac@gmail.com";
export const WHATSAPP_GROUP = "https://chat.whatsapp.com/CTjCYaXfQIv1XkwgEBMyt2";
// One inbox, three labelled streams: the tab decides which key is used.
// Web3Forms keys are public and tied to the address that receives the mail, so
// no address appears anywhere in the page source. Until the skydive and
// paraglide keys exist, every tab sends with the scuba key, so no enquiry is
// lost while the split is still being set up.
const SCUBA_KEY = "0fefecac-2013-45e9-9194-5580c2ce5181";
export const ACCESS_KEYS = {
  skydiving: SCUBA_KEY,
  paragliding: SCUBA_KEY,
  scuba: SCUBA_KEY,
  speaking: SCUBA_KEY,
};

let lastSentAt = 0;
const loadedAt = typeof Date !== "undefined" ? Date.now() : 0;
export async function submitForm(formEl, subject, key = SCUBA_KEY) {
  const data = {};
  new FormData(formEl).forEach((v, k) => { data[k] = typeof v === "string" ? v.slice(0, 2000) : ""; });
  if (data._honey) return { ok: true }; // bot filled the hidden field: pretend success, send nothing
  if (Date.now() - loadedAt < 4000) return { ok: true }; // submitted within 4 s of page load: a bot, send nothing
  if (Date.now() - lastSentAt < 15000) return { ok: false }; // stops double clicks and rapid repeat sends
  const payload = { ...data, access_key: key, subject, from_name: "skillhac.com", botcheck: false };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    const json = await res.json().catch(() => null);
    const success = !!(res.ok && json && (json.success === true || json.success === "true"));
    if (success) lastSentAt = Date.now();
    return { ok: success };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

export function fallbackLinks(subject, formEl) {
  const get = (n) => (formEl && formEl.elements[n] ? String(formEl.elements[n].value || "").trim() : "");
  const lines = [subject, get("name") && `Name: ${get("name")}`, get("email") && `Email: ${get("email")}`, get("phone") && `Phone: ${get("phone")}`, get("preferred_jump_date") && `Preferred jump date: ${get("preferred_jump_date")}`, get("age") && `Age: ${get("age")}`, get("weight_kg") && `Weight (kg): ${get("weight_kg")}`, get("message") && `Message: ${get("message")}`].filter(Boolean);
  const text = encodeURIComponent(lines.join("\n"));
  return {
    whatsapp: WHATSAPP_GROUP,
    mailto: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${text}`,
  };
}
