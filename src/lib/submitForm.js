// Sends a booking form to FormSubmit in the background so the visitor stays on the site.
// Resolves { ok: true } on success, { ok: false } on any failure (network, timeout, server error).
export const CONTACT_EMAIL = "skillhac@gmail.com";
// One inbox, three labelled streams: the tab decides the recipient.
// Temporary: only the scuba address is activated with the form service, so every
// tab sends there until the other two keys are in place. A lost enquiry matters
// more than tidy sorting. Restore the per-tab addresses when the keys arrive.
export const RECIPIENTS = {
  skydiving: "skillhac+scuba@gmail.com",
  paragliding: "skillhac+scuba@gmail.com",
  scuba: "skillhac+scuba@gmail.com",
};
export const WHATSAPP_GROUP = "https://chat.whatsapp.com/CTjCYaXfQIv1XkwgEBMyt2";

let lastSentAt = 0;
const loadedAt = typeof Date !== "undefined" ? Date.now() : 0;
export async function submitForm(formEl, subject, to = CONTACT_EMAIL) {
  const data = {};
  new FormData(formEl).forEach((v, k) => { data[k] = typeof v === "string" ? v.slice(0, 2000) : ""; });
  data._subject = subject;
  data._captcha = "false";
  data._template = "table";
  if (data._honey) return { ok: true }; // bot filled the hidden field: pretend success, send nothing
  if (Date.now() - loadedAt < 4000) return { ok: true }; // submitted within 4 s of page load: a bot, send nothing
  if (Date.now() - lastSentAt < 15000) return { ok: false }; // stops double clicks and rapid repeat sends
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 120000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
      signal: ctrl.signal,
    });
    if (!res.ok) return { ok: false };
    const json = await res.json().catch(() => null);
    const success = json && (json.success === true || json.success === "true");
    if (success) lastSentAt = Date.now();
    return { ok: !!success };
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
