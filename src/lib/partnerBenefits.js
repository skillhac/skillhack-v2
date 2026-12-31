// PREVIEW ONLY. Wording proposed for Syam to review. No financial return is promised.
export const BENEFITS = [
  ["Investors", "Possible benefit: early association with a story-led, research-backed project with a clear plan and milestones.", "In return: regular progress updates, access to the plan and milestones, and a named place as a backer on skillhac.com. No financial return is promised or implied."],
  ["Sponsors", "Possible benefit: visibility next to a mission that is easy to talk about, and a story your team and customers can follow.", "In return: your logo and a mention on skillhac.com and social channels, photo and video content from training and jumps, and a story you can share with your own audience."],
  ["Media partners", "Possible benefit: a first-hand story with a clear arc, from a skydiver without a limb from India working towards a 43,000 ft wingsuit flight.", "In return: interviews, access to training and behind-the-scenes footage, and updates as each milestone happens."],
  ["Official endorsement", "Possible benefit: association with a public, transparent mission that supports hope for chronically ill and dialysis patients.", "In return: your seal or letter shown on skillhac.com, and public credit for the endorsement."],
  ["Communities", "Possible benefit: a mission your members can follow and take part in.", "In return: talks and Q&A sessions, shared updates, and a place for your community on the supporters page."],
  ["Foundations and CSR partners", "Possible benefit: a clear impact story for your CSR work, tied to chronic illness, transplant and disability causes.", "In return: progress reports on what your support enabled, public credit on skillhac.com, and stories and content you can use in your own CSR reporting."],
  ["Prosthetic engineering partners", "Possible benefit: real-world testing of prosthetic work in a demanding setting, with feedback from an athlete who uses it.", "In return: test feedback from wind-tunnel and skydiving work, a case study of how your work performs, and credit as the engineering partner."],
  ["Gear and technology partners", "Possible benefit: your equipment tested and shown in real use, with honest user feedback.", "In return: photo and video content with your gear, product feedback, and credit across the site and channels."],
  ["University partners", "Possible benefit: a real project with a clear plan and milestones for students and researchers to learn from and work on.", "In return: named credit on skillhac.com, progress updates at each milestone, and, only if both sides agree, research collaboration and shared data from the wind-tunnel and flight work. Nothing is promised."],
  ["Medical research partners", "Possible benefit: a rare case to study, with the athlete's consent and under your own ethics rules.", "In return: his cooperation and, where agreed, flight and performance data from the wind-tunnel and wingsuit work, and credit on any published result."],
];

const V_VIEWS = "About 3.8 million public video views, counted Dec 5 2026: Instagram reels featuring him on his profile about 3.7 million (129 reels, including collabs with partner pages, of which at least 1.63 million on his own page, a floor from rounded counters), YouTube videos about him about 117,000 (15 videos), his own YouTube channel 4,559.";
const V_PRESS = "24 articles in 15 outlets, 2018 to 2026, including The Week, Mathrubhumi and Onmanorama.";
const V_NOTE = "The 3.6 million (Insights, last 2 years, his own account) and the 3.7 million (public Reels tab, collabs and older reels included) overlap and use different counts, so they are never added together. Public view counters, some rounded. Views are not unique people, and Instagram figures include collab reels.";
export const VISIBILITY = {
  "Investors": [V_VIEWS, V_PRESS, V_NOTE],
  "Sponsors": [V_VIEWS, V_PRESS, V_NOTE],
  "Media partners": [V_PRESS, V_VIEWS, V_NOTE],
  "Official endorsement": [V_PRESS, V_VIEWS, V_NOTE],
  "Communities": [V_VIEWS, V_PRESS, V_NOTE],
  "Foundations and CSR partners": [V_PRESS, V_VIEWS, "Coverage specific to transplant, dialysis and disability causes has not been counted yet.", V_NOTE],
  "Prosthetic engineering partners": [V_VIEWS, V_PRESS, "Reach among prosthetics and engineering audiences has not been measured yet.", V_NOTE],
  "Gear and technology partners": [V_VIEWS, V_PRESS, "Reach specific to skydiving and wingsuit audiences has not been measured yet.", V_NOTE],
  "University partners": [V_PRESS, V_VIEWS, "Reach among university and student audiences has not been measured yet.", V_NOTE],
  "Medical research partners": [V_PRESS, V_VIEWS, "Medical, dialysis and transplant coverage has not been counted separately yet.", V_NOTE],
};



// Expected visibility: estimates only, never promises. Each line shows its basis.
const E_MATH = "Basis: reels shown on his profile average about 28,000 views each (3.7 million views over 129 reels, collabs included). If a milestone produces 10 to 20 new reels or videos at that average, that is roughly 280,000 to 560,000 public views. The 10 to 20 is an assumption, and an average can hide a few big reels and many small ones.";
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
  "University partners": ["No figure for university or student audiences can be given yet. Your credit would appear next to coverage of each milestone."],
  "Medical research partners": ["No defensible audience figure can be given for this partner type yet. Published results would be credited to you, and reach would depend on the journal or outlet."],
};

// Total In return for everyone together, volunteers included. Proposed wording, no promises.
// Highlights come from Syam's own Instagram Insights screenshots (last 90 days) and the verified press count.
export const TOTAL = {
  inReturn: "Everyone who stands with the mission, partners and volunteers together, gets named credit on skillhac.com, progress updates at each milestone, and a place in the story and content as it happens. Volunteers also take part from the inside through the volunteer group.",
  highlights: [
    ["3.7 million", "views on reels featuring him on his Instagram profile, including collabs with partner pages", "Reels tab, Dec 5 2026, 129 reels, a floor from rounded counters. On his own page alone: at least 1.63 million"],
    ["3.6 million", "views across reels, posts and stories on Instagram in the last 2 years", "Last 2 years, Instagram Insights, items listed, a floor: reels 2,202,300, posts 846,000, stories 570,600"],
    ["116,984", "views on 15 YouTube videos and podcasts by others about him", "Counted from public YouTube counters on Dec 5 2026, 97K of it on two 2020 videos"],
    ["24 articles", "in 15 outlets, 2018 to 2026", "Counted from the press list on skillhac.com. No readership counters exist"],
  ],
  audience: "Social media reach: 218,963 Instagram views and 36,113 viewers in the last 90 days (Insights), 65,872 Instagram followers, 4,559 views on his own YouTube channel (public counter, Dec 5 2026). Audience (Insights): 77% men, 60% aged 25 to 34, 73.7% in India and 10.6% in the UAE.",
  visibility: [V_VIEWS, V_PRESS, V_NOTE, "The 218,963 and 36,113 Instagram figures cover the last 90 days only. The 3.6 million covers the last 2 years. Neither is all time. The press figure is a count of articles."],
  expected: ["Everyone is shown together, so the same reach is shared and is not added up per partner.", "A milestone such as a record flight would add new content and coverage, but no count can be promised."],
};
