import { BENNOVATE_DOMAINS } from "./domains";
import {
  AccessKind,
  RAW_DELEGATE_SESSIONS,
  RawDelegateSession,
  TrackRole,
} from "./delegateSessions";
import {
  EXPO_CATEGORY_META,
  ExpoCategory,
  RAW_EXPO_SESSIONS,
  RawExpoSession,
} from "./expoSessions";

export type { AccessKind, TrackRole, ExpoCategory };

export type AgendaStream = "all" | "delegate" | "expo";

export interface SummitDayMeta {
  day: 0 | 1 | 2 | 3;
  label: string;
  shortLabel: string;
  date: string;
  isoDate: string;
  theme: string;
  headlineTheme: string;
  question?: string;
}

export interface UnifiedSummitSession {
  id: string;
  slug: string;
  title: string;
  summary: string;
  agenda: "delegate" | "expo";
  day: 0 | 1 | 2 | 3 | "all";
  dateLabel: string;
  startTime: string | null;
  endTime: string | null;
  timingLabel: string;
  timezone: "Asia/Kolkata";
  track: TrackRole | Exclude<ExpoCategory, "all">;
  format: string;
  theme: string;
  domainIds: string[];
  accessKind: AccessKind;
  accessLabel: string;
  status: "confirmed" | "tentative";
  flagship: boolean;
  inviteNote?: string;
  updatedAt: string;
}

export const SUMMIT_DAYS: SummitDayMeta[] = [
  {
    day: 0,
    label: "Pre-Summit Gala",
    shortLabel: "24 Feb",
    date: "Wednesday, 24 February 2027",
    isoDate: "2027-02-24",
    theme: "Pre-Summit Welcome Gala Dinner",
    headlineTheme: "Welcome Gala",
    question:
      "We invite you to join us on the eve of Bennovate 5.0 for warm conversation, live music, and dinner before the three-day summit opens.",
  },
  {
    day: 1,
    label: "Day 1",
    shortLabel: "25 Feb",
    date: "Thursday, 25 February 2027",
    isoDate: "2027-02-25",
    theme: "Entrepreneurship for Everyone",
    headlineTheme: "For Everyone",
    question: "Who gets to become an entrepreneur?",
  },
  {
    day: 2,
    label: "Day 2",
    shortLabel: "26 Feb",
    date: "Friday, 26 February 2027",
    isoDate: "2027-02-26",
    theme: "Entrepreneurship Everywhere",
    headlineTheme: "Everywhere",
    question:
      "What happens when entrepreneurship transcends disciplines and industries?",
  },
  {
    day: 3,
    label: "Day 3",
    shortLabel: "27 Feb",
    date: "Saturday, 27 February 2027",
    isoDate: "2027-02-27",
    theme: "Entrepreneurship Without Borders",
    headlineTheme: "Without Borders",
    question:
      "How can institutions collaborate to build a more entrepreneurial world?",
  },
];

export const PICKS_STORAGE_KEY = "bennovate5-picks";
export const SCHEDULE_UPDATED_AT = "Schedule baseline verified for February 2027";

function slugifyTitle(id: string, title: string): string {
  const clean = title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return `${id}-${clean}`;
}

function matchDomainsForTheme(theme: string): string[] {
  const matched = BENNOVATE_DOMAINS.filter((d) =>
    d.programmeThemes.some(
      (pt) => pt.toLowerCase() === theme.toLowerCase()
    )
  ).map((d) => d.id);
  return matched;
}

function formatDelegateTiming(s: RawDelegateSession): string {
  if (s.end === "onwards") return `${s.start} onwards`;
  if (s.end) return `${s.start} – ${s.end}`;
  return s.start;
}

function getAccessLabel(kind: AccessKind, agenda: "delegate" | "expo"): string {
  if (agenda === "expo") return "Delegate & Student Pass";
  if (kind === "closed") return "Invite-only";
  if (kind === "booked") return "Pre-booked 1:1";
  if (kind === "info") return "All Accredited Participants";
  return "Open to Delegate Passes";
}

function mapDelegateSession(s: RawDelegateSession): UnifiedSummitSession {
  const dayMeta = SUMMIT_DAYS.find((d) => d.day === s.day);
  return {
    id: s.id,
    slug: slugifyTitle(s.id, s.title),
    title: s.title,
    summary: s.summary,
    agenda: "delegate",
    day: s.day,
    dateLabel: dayMeta?.date || "24–27 February 2027",
    startTime: s.start,
    endTime: s.end || null,
    timingLabel: formatDelegateTiming(s),
    timezone: "Asia/Kolkata",
    track: s.track,
    format: s.format,
    theme: s.theme,
    domainIds: matchDomainsForTheme(s.theme),
    accessKind: s.kind,
    accessLabel: getAccessLabel(s.kind, "delegate"),
    status: "confirmed",
    flagship: Boolean(s.flagship),
    inviteNote: s.inviteNote,
    updatedAt: SCHEDULE_UPDATED_AT,
  };
}

function mapExpoSession(e: RawExpoSession): UnifiedSummitSession {
  const catMeta = EXPO_CATEGORY_META.find((c) => c.id === e.category);
  const dayMeta =
    e.day === "all" ? null : SUMMIT_DAYS.find((d) => d.day === e.day);
  return {
    id: e.id,
    slug: slugifyTitle(e.id, e.title),
    title: e.title,
    summary: e.details,
    agenda: "expo",
    day: e.day,
    dateLabel: dayMeta ? dayMeta.date : "25–27 February 2027 (All 3 Days)",
    startTime: e.start,
    endTime: e.end,
    timingLabel: e.timing,
    timezone: "Asia/Kolkata",
    track: e.category,
    format: catMeta?.label || "Expo & Student Programme",
    theme:
      e.category === "competitions"
        ? "Startup Funding"
        : e.category === "student"
          ? "Entrepreneurship Education"
          : "Expo & Business Bazaar",
    domainIds: e.category === "student" ? ["youth-campus"] : [],
    accessKind: "open",
    accessLabel:
      e.category === "expo" || e.category === "student"
        ? "Student & Delegate Passes"
        : "Summit & Track Participants",
    status: e.status,
    flagship: Boolean(e.flagship),
    updatedAt: SCHEDULE_UPDATED_AT,
  };
}

export const DELEGATE_SESSIONS: UnifiedSummitSession[] =
  RAW_DELEGATE_SESSIONS.map(mapDelegateSession);

export const EXPO_SESSIONS: UnifiedSummitSession[] =
  RAW_EXPO_SESSIONS.map(mapExpoSession);

export const ALL_SUMMIT_SESSIONS: UnifiedSummitSession[] = [
  ...DELEGATE_SESSIONS,
  ...EXPO_SESSIONS,
];

const SESSION_BY_SLUG = new Map(ALL_SUMMIT_SESSIONS.map((s) => [s.slug, s]));
const SESSION_BY_ID = new Map(ALL_SUMMIT_SESSIONS.map((s) => [s.id, s]));

export function getSessionBySlug(slug: string): UnifiedSummitSession | undefined {
  return SESSION_BY_SLUG.get(slug);
}

export function getSessionById(id: string): UnifiedSummitSession | undefined {
  return SESSION_BY_ID.get(id);
}

export function getRelatedSessions(
  session: UnifiedSummitSession,
  limit = 4
): UnifiedSummitSession[] {
  return ALL_SUMMIT_SESSIONS.filter(
    (other) =>
      other.id !== session.id &&
      (other.theme === session.theme ||
        (other.day === session.day && other.track === session.track))
  ).slice(0, limit);
}

export function getUniqueThemes(): string[] {
  return Array.from(new Set(ALL_SUMMIT_SESSIONS.map((s) => s.theme))).sort();
}

export function getUniqueFormats(): string[] {
  return Array.from(new Set(ALL_SUMMIT_SESSIONS.map((s) => s.format))).sort();
}

export function buildIcsEvent(session: UnifiedSummitSession): string {
  const dayMeta =
    session.day === "all"
      ? SUMMIT_DAYS[1]
      : SUMMIT_DAYS.find((d) => d.day === session.day) || SUMMIT_DAYS[1];
  const dateCompact = dayMeta.isoDate.replace(/-/g, "");
  const startRaw = (session.startTime || "09:30").replace(":", "");
  const endRaw =
    session.endTime && session.endTime !== "onwards"
      ? session.endTime.replace(":", "")
      : String(Math.min(23, Number(startRaw.slice(0, 2)) + 1)).padStart(2, "0") +
        startRaw.slice(2);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Bennett University CIE//Bennovate 5.0//EN",
    "BEGIN:VEVENT",
    `UID:${session.id}@bennovate.bennett.edu.in`,
    `DTSTART;TZID=Asia/Kolkata:${dateCompact}T${startRaw}00`,
    `DTEND;TZID=Asia/Kolkata:${dateCompact}T${endRaw}00`,
    `SUMMARY:${session.title.replace(/,/g, "\\,")}`,
    `DESCRIPTION:${session.summary.replace(/\n/g, " ").replace(/,/g, "\\,")}`,
    "LOCATION:Bennett University\\, Plot Nos 8-11\\, TechZone II\\, Greater Noida\\, Delhi NCR\\, India",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export { RAW_DELEGATE_SESSIONS, RAW_EXPO_SESSIONS, EXPO_CATEGORY_META };
