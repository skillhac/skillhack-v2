// PREVIEW ONLY. Wording proposed for Syam to review. No financial return is promised.
export const BENEFITS = [
  ["Investors", "Possible benefit: early association with a story-led, research-backed project with a clear plan and milestones.", "In return: regular progress updates, access to the plan and milestones, and a named place as a backer on skillhac.com. No financial return is promised or implied."],
  ["Sponsors", "Possible benefit: visibility next to a mission that is easy to talk about, and a story your team and customers can follow.", "In return: your logo and a mention on skillhac.com and social channels, photo and video content from training and jumps, and a story you can share with your own audience."],
  ["Media partners", "Possible benefit: a first-hand story with a clear arc, from a para skydiver from India working towards a 41,000 ft wingsuit flight.", "In return: interviews, access to training and behind-the-scenes footage, and updates as each milestone happens."],
  ["Official endorsement", "Possible benefit: association with a public, transparent mission that supports hope for chronically ill and dialysis patients.", "In return: your seal or letter shown on skillhac.com, and public credit for the endorsement."],
  ["Communities", "Possible benefit: a mission your members can follow and take part in.", "In return: talks and Q&A sessions, shared updates, and a place for your community on the supporters page."],
  ["Foundations and CSR partners", "Possible benefit: a clear impact story for your CSR work, tied to chronic illness, transplant and disability causes.", "In return: progress reports on what your support enabled, public credit on skillhac.com, and stories and content you can use in your own CSR reporting."],
  ["Prosthetic engineering partners", "Possible benefit: real-world testing of prosthetic work in a demanding setting, with feedback from an athlete who uses it.", "In return: test feedback from wind-tunnel and skydiving work, a case study of how your work performs, and credit as the engineering partner."],
  ["Gear and technology partners", "Possible benefit: your equipment tested and shown in real use, with honest user feedback.", "In return: photo and video content with your gear, product feedback, and credit across the site and channels."],
  ["Medical research partners", "Possible benefit: a rare case to study, with the athlete's consent and under your own ethics rules.", "In return: his cooperation and, where agreed, flight and performance data from the wind-tunnel and wingsuit work, and credit on any published result."],
];

const V_VIEWS = "About 841,000 public video views across sampled Instagram reels and YouTube videos about Syam (Instagram reels 786,528 across 51 reels; YouTube videos on other channels 49,615; own channel 4,464).";
const V_PRESS = "24 articles in 15 outlets, 2018 to 2026, including The Week, Mathrubhumi and Onmanorama.";
const V_NOTE = "Public view counters as of 4 December 2026. Some counters are rounded and views are not unique people.";
export const VISIBILITY = {
  "Investors": [V_VIEWS, V_PRESS, V_NOTE],
  "Sponsors": [V_VIEWS, V_PRESS, V_NOTE],
  "Media partners": [V_PRESS, V_VIEWS, V_NOTE],
  "Official endorsement": [V_PRESS, V_VIEWS, V_NOTE],
  "Communities": [V_VIEWS, V_PRESS, V_NOTE],
  "Foundations and CSR partners": [V_PRESS, V_VIEWS, "Coverage specific to transplant, dialysis and disability causes has not been counted yet.", V_NOTE],
  "Prosthetic engineering partners": [V_VIEWS, V_PRESS, "Reach among prosthetics and engineering audiences has not been measured yet.", V_NOTE],
  "Gear and technology partners": [V_VIEWS, V_PRESS, "Reach specific to skydiving and wingsuit audiences has not been measured yet.", V_NOTE],
  "Medical research partners": [V_PRESS, V_VIEWS, "Medical, dialysis and transplant coverage has not been counted separately yet.", V_NOTE],
};



// Expected visibility: estimates only, never promises. Each line shows its basis.
const E_MATH = "Basis: Syam's counted Instagram reels average about 15,000 views each (786,528 views over 51 reels). If a milestone produces 10 to 20 new reels or videos at that average, that is roughly 150,000 to 300,000 public views. The 10 to 20 is an assumption, and an average can hide a few big reels and many small ones.";
const E_SCALE = "For scale only: Red Bull Stratos in 2012, backed by a major brand, had more than 8 million concurrent live viewers on YouTube at its peak (Guinness World Records). That is a different budget and media scale and is not an expectation for this mission.";
const E_PRESS = "Basis: 24 articles in 15 outlets between 2018 and 2026, with his past outlets as the starting point. A milestone such as a record flight may draw more coverage, but no article count can be promised.";
export const EXPECTED = {
  "Investors": [E_MATH],
  "Sponsors": ["Title sponsor: your name carried on content from each milestone.", E_MATH, E_SCALE],
  "Media partners": [E_PRESS, "First access to new footage and interviews at each milestone.", E_SCALE],
  "Official endorsement": [E_PRESS, "Endorsement would be shown next to coverage of each milestone. No figure can be given for this partner type yet."],
  "Communities": [E_MATH],
  "Foundations and CSR partners": [E_MATH, "No figure for transplant, dialysis or disability-cause audiences can be given yet."],
  "Prosthetic engineering partners": [E_MATH, "Content showing your work in use would be part of that count. No figure for engineering audiences can be given yet."],
  "Gear and technology partners": [E_MATH, "Content showing your gear in use would be part of that count. No figure for skydiving audiences can be given yet."],
  "Medical research partners": ["No defensible audience figure can be given for this partner type yet. Published results would be credited to you, and reach would depend on the journal or outlet."],
};

// Total In return for everyone together, volunteers included. Proposed wording, no promises.
// Highlights come from Syam's own Instagram Insights screenshots (last 90 days) and the verified press count.
export const TOTAL = {
  inReturn: "Everyone who stands with the mission, partners and volunteers together, gets named credit on skillhac.com, progress updates at each milestone, and a place in the story and content as it happens. Volunteers also take part from the inside through the volunteer group.",
  highlights: [
    ["218,963", "Instagram views, last 90 days", "Instagram Insights, last 90 days"],
    ["36,113", "Instagram viewers, last 90 days", "Instagram Insights, last 90 days"],
    ["65,872", "Instagram followers", "Instagram Insights"],
    ["24 articles", "in 15 outlets, 2018 to 2026", "Counted from the press list on skillhac.com"],
  ],
  audience: "Instagram audience (Insights): 77% men, 60% aged 25 to 34, 73.7% in India and 10.6% in the UAE.",
  visibility: [V_PRESS, "Instagram figures are from the account's own Insights for the last 90 days, not all time. Press count is the number of articles, not readers."],
  expected: ["Everyone is shown together, so the same reach is shared and is not added up per partner.", "A milestone such as a record flight would add new content and coverage, but no count can be promised."],
};
