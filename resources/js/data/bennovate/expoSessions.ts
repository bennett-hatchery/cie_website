export type ExpoCategory = "all" | "expo" | "student" | "competitions";

export interface RawExpoSession {
  id: string;
  category: Exclude<ExpoCategory, "all">;
  title: string;
  timing: string;
  day: 1 | 2 | 3 | "all";
  start: string | null;
  end: string | null;
  details: string;
  flagship?: boolean;
  status: "confirmed" | "tentative";
}

export const EXPO_CATEGORY_META: {
  id: Exclude<ExpoCategory, "all">;
  label: string;
  subtitle: string;
}[] = [
  {
    id: "expo",
    label: "Expo (All 3 Days)",
    subtitle: "Open to Student Pass holders, Exhibitors, and all Delegate Pass holders.",
  },
  {
    id: "student",
    label: "Student Programme",
    subtitle: "Dedicated student competitions, sprints, and showcase rounds (timings to be published).",
  },
  {
    id: "competitions",
    label: "Competitions & Pitch Cup",
    subtitle: "Pitch Made in Heaven Global Pitch Final and combined Expo and Student awards.",
  },
];

export const RAW_EXPO_SESSIONS: RawExpoSession[] = [
  // EXPO
  {
    id: "e1",
    category: "expo",
    title: "Startup Exhibition & Business Bazaar",
    timing: "All 3 Days, 09:30 to 18:00",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "Exhibition showcasing 100 shortlisted startups across International (20), State (50), and General (30) pavilions.",
    status: "confirmed",
  },
  {
    id: "e2",
    category: "expo",
    title: "Country & State Pavilions",
    timing: "All 3 Days",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "20 dedicated desks featuring the CIE Help Desk, 10 State & Country desks, 4 central government departments, and 4 corporate/trade bodies.",
    status: "confirmed",
  },
  {
    id: "e3",
    category: "expo",
    title: "Open Stalls",
    timing: "All 3 Days",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "10 stalls rotating daily — highlighting 30 grassroots and first-time innovators over three days.",
    status: "confirmed",
  },
  {
    id: "e4",
    category: "expo",
    title: "University Desks",
    timing: "All 3 Days",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "Partner universities showcasing entrepreneurship programmes, campus incubators, and active E-Cells.",
    status: "confirmed",
  },
  {
    id: "e5",
    category: "expo",
    title: "Talent Bazaar — Internship & Hiring Fair",
    timing: "All 3 Days",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "Exhibiting startups and participating companies interviewing students directly for internships and full-time roles.",
    status: "confirmed",
  },
  {
    id: "e7",
    category: "expo",
    title: "Expo Mentorship Desk",
    timing: "All 3 Days",
    day: "all",
    start: "09:30",
    end: "18:00",
    details: "Drop-in advisory and one-to-one mentoring desks supporting exhibiting startups.",
    status: "confirmed",
  },
  {
    id: "e8",
    category: "expo",
    title: "Night Bazaar",
    timing: "Days 1 to 3, 17:30 onwards",
    day: "all",
    start: "17:30",
    end: "onwards",
    details: "Evening bazaar featuring Startup Street, State Pavilion Street (regional products), and the Artisan & Organic Mela.",
    status: "confirmed",
  },

  // STUDENT PROGRAMME
  {
    id: "st1",
    category: "student",
    title: "SparkUp",
    timing: "Day 1, Timing to be announced",
    day: 1,
    start: null,
    end: null,
    details: "University student teams competing to solve live industry problem statements.",
    status: "tentative",
  },
  {
    id: "st2",
    category: "student",
    title: "Campus to Company",
    timing: "Day 1, Timing to be announced",
    day: 1,
    start: null,
    end: null,
    details: "8 selected student-led startups pitching their ventures directly to visiting investors.",
    status: "tentative",
  },
  {
    id: "st3",
    category: "student",
    title: "Future Founder Build Sprint",
    timing: "Days 1 and 2",
    day: 1,
    start: null,
    end: null,
    details: "Build sprint begins Day 1 evening, demo evaluation takes place Day 2 morning, and top 6 teams advance to the Grand Finale.",
    status: "confirmed",
  },
  {
    id: "st4",
    category: "student",
    title: "Pitch to Bridge — Final",
    timing: "Day 2, Timing to be announced",
    day: 2,
    start: null,
    end: null,
    details: "8 shortlisted early-stage teams delivering 3-minute pitches followed by 2 minutes of jury questions.",
    status: "tentative",
  },
  {
    id: "st5",
    category: "student",
    title: "Future Founders Grand Finale",
    timing: "Day 2, 17:00 to 18:00 (Proposed)",
    day: 2,
    start: "17:00",
    end: "18:00",
    details: "Top 6 Build Sprint finalist teams demonstrate working prototypes before the finale jury.",
    status: "tentative",
  },
  {
    id: "st6",
    category: "student",
    title: "Student Awards",
    timing: "Day 3, 16:00 (Proposed)",
    day: 3,
    start: "16:00",
    end: null,
    details: "Combined student competition awards honoring SparkUp, Campus to Company, Pitch to Bridge, Future Founders, and E-Cell winners.",
    status: "tentative",
  },

  // COMPETITIONS
  {
    id: "c1",
    category: "competitions",
    title: "Pitch Cup Finalists Announced",
    timing: "Day 2, 18:00",
    day: 2,
    start: "18:00",
    end: "18:30",
    details: "Official announcement of the 9 shortlisted Global Pitch Finalists.",
    status: "confirmed",
  },
  {
    id: "c2",
    category: "competitions",
    title: "Pitch Made in Heaven — Global Pitch Final (Pitch Cup)",
    flagship: true,
    timing: "Day 3, 15:30 to 16:55",
    day: 3,
    start: "15:30",
    end: "16:55",
    details: "9 finalists (4 State incl. 1 UP, 3 General, 2 International) pitch in two parts (3-min pitch + 3-min jury Q&A) before an investor jury.",
    status: "confirmed",
  },
  {
    id: "c3",
    category: "competitions",
    title: "Expo Awards",
    timing: "Day 3, 17:00 to 17:30",
    day: 3,
    start: "17:00",
    end: "17:30",
    details: "Honoring Pitch Cup winners (incubation offer at Bennett Hatchery Foundation, investor meetings, and stage at Bennovate 6.0) alongside student winners.",
    status: "confirmed",
  },
];
