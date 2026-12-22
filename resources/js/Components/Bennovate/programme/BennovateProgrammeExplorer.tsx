import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { Calendar, ChevronDown, Filter, Search, X } from "lucide-react";
import "../BennovateRegistration.css";
import "../BennovateAgenda.css";
import { BennovateExpoPane } from "../BennovateExpoSection";
import {
  ALL_SUMMIT_SESSIONS,
  AgendaStream,
  DELEGATE_SESSIONS,
  EXPO_SESSIONS,
  PICKS_STORAGE_KEY,
  SCHEDULE_UPDATED_AT,
  SUMMIT_DAYS,
  UnifiedSummitSession,
  buildIcsEvent,
  getUniqueFormats,
  getUniqueThemes,
} from "@/data/bennovate/programme";
import { CULTURAL_EXTENSION } from "@/data/bennovate/manifesto";

type ExplorerView = "split" | "list" | "matrix";
type DayFilter = 0 | 1 | 2 | 3 | "all";
type TrackFilter = "all" | "main" | "breakouts";

const GALA_SESSION_IDS = new Set(["s46", "s86", "s118"]);

const durationMinutes = (s: UnifiedSummitSession): number => {
  if (!s.startTime || !s.endTime || s.endTime === "onwards") return 60;
  const [sh, sm] = s.startTime.split(":").map(Number);
  const [eh, em] = s.endTime.split(":").map(Number);
  if (Number.isNaN(sh) || Number.isNaN(eh)) return 60;
  return Math.max(15, eh * 60 + em - (sh * 60 + sm));
};

const slotKeyOf = (s: UnifiedSummitSession): string =>
  `${s.day}|${s.startTime || s.id}`;

const getTimelineKicker = (s: UnifiedSummitSession): string => {
  if (s.day === 0) return "Open to All";
  if (s.id === "s86") return "By Invitation";
  if (GALA_SESSION_IDS.has(s.id)) return "Open to All";
  return s.agenda === "expo" ? "Expo & Competition" : "Main Stage — Open to All";
};

const getExportTrackLabel = (s: UnifiedSummitSession): string => {
  if (s.agenda === "expo") return `Track: ${s.format}`;
  if (s.day === 0) return "Pre-Summit Gala — Open to All";
  if (s.id === "s86") return "Evening Gala (By Invitation)";
  if (GALA_SESSION_IDS.has(s.id)) return "Evening Gala — Open to All";
  return s.track === "main" ? "Main Stage" : "Opt-In Breakout";
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function parseUrlParams(): {
  day: DayFilter;
  agenda: AgendaStream;
  track: TrackFilter;
  theme: string;
  format: string;
  view: ExplorerView;
  flagship: boolean;
  picks: boolean;
  q: string;
} {
  if (typeof window === "undefined") {
    return {
      day: 1,
      agenda: "all",
      track: "all",
      theme: "all",
      format: "all",
      view: "split",
      flagship: false,
      picks: false,
      q: "",
    };
  }
  const p = new URLSearchParams(window.location.search);
  const rawDay = p.get("day");
  const day: DayFilter =
    rawDay === "0"
      ? 0
      : rawDay === "1"
        ? 1
        : rawDay === "2"
          ? 2
          : rawDay === "3"
            ? 3
            : rawDay === "all"
              ? "all"
              : 1;
  const rawAgenda = p.get("agenda");
  const agenda: AgendaStream =
    rawAgenda === "delegate" || rawAgenda === "expo" ? rawAgenda : "all";
  const rawTrack = p.get("track");
  const track: TrackFilter =
    rawTrack === "main" || rawTrack === "breakouts" ? rawTrack : "all";
  const rawView = p.get("view");
  const view: ExplorerView =
    rawView === "list" || rawView === "matrix" || rawView === "split"
      ? rawView
      : "split";

  return {
    day,
    agenda,
    track,
    theme: p.get("theme") || "all",
    format: p.get("format") || "all",
    view,
    flagship: p.get("flagship") === "1",
    picks: p.get("picks") === "1",
    q: p.get("q") || "",
  };
}

export default function BennovateProgrammeExplorer() {
  const initial = useMemo(() => parseUrlParams(), []);

  const [activeDay, setActiveDay] = useState<DayFilter>(initial.day);
  const [agendaStream, setAgendaStream] = useState<AgendaStream>(initial.agenda);
  const [trackFilter, setTrackFilter] = useState<TrackFilter>(initial.track);
  const [themeFilter, setThemeFilter] = useState<string>(initial.theme);
  const [formatFilter, setFormatFilter] = useState<string>(initial.format);
  const [viewMode, setViewMode] = useState<ExplorerView>(initial.view);
  const [searchQuery, setSearchQuery] = useState<string>(initial.q);
  const [flagshipOnly, setFlagshipOnly] = useState<boolean>(initial.flagship);
  const [myPicksOnly, setMyPicksOnly] = useState<boolean>(initial.picks);

  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [openBreakoutSlots, setOpenBreakoutSlots] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [picks, setPicks] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = JSON.parse(localStorage.getItem(PICKS_STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) {
        const valid = new Set(ALL_SUMMIT_SESSIONS.map((s) => s.id));
        return saved.filter((id) => typeof id === "string" && valid.has(id));
      }
    } catch {
      return [];
    }
    return [];
  });

  const leftMobileScrollRef = useRef<HTMLDivElement>(null);
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | null>(null);
  const isPoppingRef = useRef(false);
  const [leftScrollProgress, setLeftScrollProgress] = useState(0);

  const uniqueThemes = useMemo(() => getUniqueThemes(), []);
  const uniqueFormats = useMemo(() => getUniqueFormats(), []);
  const pickSet = useMemo(() => new Set(picks), [picks]);
  const sessionById = useMemo(
    () => new Map(ALL_SUMMIT_SESSIONS.map((s) => [s.id, s])),
    []
  );

  // Sync URL query parameters and handle browser Back/Forward
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (activeDay !== 1) params.set("day", String(activeDay));
    if (agendaStream !== "all") params.set("agenda", agendaStream);
    if (trackFilter !== "all") params.set("track", trackFilter);
    if (themeFilter !== "all") params.set("theme", themeFilter);
    if (formatFilter !== "all") params.set("format", formatFilter);
    if (viewMode !== "split") params.set("view", viewMode);
    if (flagshipOnly) params.set("flagship", "1");
    if (myPicksOnly) params.set("picks", "1");
    if (searchQuery.trim()) params.set("q", searchQuery.trim());

    const qs = params.toString();
    const targetUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    if (`${window.location.pathname}${window.location.search}` !== targetUrl) {
      window.history.pushState(null, "", targetUrl);
    }
  }, [
    activeDay,
    agendaStream,
    trackFilter,
    themeFilter,
    formatFilter,
    viewMode,
    flagshipOnly,
    myPicksOnly,
    searchQuery,
  ]);

  useEffect(() => {
    const onPopState = () => {
      isPoppingRef.current = true;
      const parsed = parseUrlParams();
      setActiveDay(parsed.day);
      setAgendaStream(parsed.agenda);
      setTrackFilter(parsed.track);
      setThemeFilter(parsed.theme);
      setFormatFilter(parsed.format);
      setViewMode(parsed.view);
      setFlagshipOnly(parsed.flagship);
      setMyPicksOnly(parsed.picks);
      setSearchQuery(parsed.q);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  useEffect(() => {
    try {
      localStorage.setItem(PICKS_STORAGE_KEY, JSON.stringify(picks));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [picks]);

  useEffect(() => {
    if (!sheetOpen && !mobileFiltersOpen) return;
    const lenis = (window as any).__lenis;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    lenis?.stop?.();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheetOpen(false);
        setMobileFiltersOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      lenis?.start?.();
    };
  }, [sheetOpen, mobileFiltersOpen]);

  const togglePick = (session: UnifiedSummitSession) => {
    if (session.accessKind !== "open" || session.day === 0) return;
    if (pickSet.has(session.id)) {
      setPicks((prev) => prev.filter((id) => id !== session.id));
      showToast(`Removed from schedule: ${session.title}`);
      return;
    }

    if (session.agenda === "delegate") {
      const slot = slotKeyOf(session);
      const conflict = picks
        .map((id) => sessionById.get(id))
        .find(
          (item) =>
            item &&
            item.agenda === "delegate" &&
            slotKeyOf(item) === slot
        );

      if (conflict) {
        setPicks((prev) => [
          ...prev.filter((id) => id !== conflict.id),
          session.id,
        ]);
        showToast(
          `Swapped "${conflict.title}" for "${session.title}" (overlapping time slot)`
        );
        return;
      }
    }

    setPicks((prev) => [...prev, session.id]);
    showToast(`Added to your delegate pass: ${session.title}`);
  };

  const clearAllPicks = () => {
    if (!picks.length) return;
    setPicks([]);
    showToast("Cleared your personal schedule");
  };

  const downloadSessionIcs = (s: UnifiedSummitSession) => {
    const ics = buildIcsEvent(s);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${s.slug}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded calendar file (.ics) for ${s.title}`);
  };

  const sortedPickedSessions = useMemo(() => {
    return picks
      .map((id) => sessionById.get(id))
      .filter((s): s is UnifiedSummitSession => Boolean(s))
      .sort((a, b) => {
        const da = a.day === "all" ? 9 : a.day;
        const db = b.day === "all" ? 9 : b.day;
        return da - db || (a.startTime || "99").localeCompare(b.startTime || "99");
      });
  }, [picks, sessionById]);

  const totalPickedHours = useMemo(() => {
    const totalMins = sortedPickedSessions.reduce(
      (sum, s) => sum + durationMinutes(s),
      0
    );
    return Math.round(totalMins / 6) / 10;
  }, [sortedPickedSessions]);

  const buildPlainScheduleText = (): string => {
    if (!sortedPickedSessions.length) return "";
    const sections = SUMMIT_DAYS.map((D) => {
      const items = sortedPickedSessions.filter((s) => s.day === D.day);
      if (!items.length) return "";
      const rows = items.map(
        (s) =>
          `${s.timingLabel} IST  |  ${s.title} (${getExportTrackLabel(s)}${
            s.inviteNote ? ` — ${s.inviteNote}` : ""
          })`
      );
      return `${D.label} — ${D.date}\n${rows.join("\n")}`;
    }).filter(Boolean);

    const allDaysExpo = sortedPickedSessions.filter((s) => s.day === "all");
    if (allDaysExpo.length) {
      sections.push(
        `All Three Summit Days (Expo & Competition)\n${allDaysExpo
          .map((s) => `${s.timingLabel}  |  ${s.title}`)
          .join("\n")}`
      );
    }

    return `MY BENNOVATE 5.0 SCHEDULE\nBennett University, Delhi NCR (24–27 February 2027)\n\n${sections.join(
      "\n\n"
    )}\n`;
  };

  const copySchedule = async () => {
    const text = buildPlainScheduleText();
    if (!text) {
      showToast("Pick at least one session first");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast("Personal schedule copied to clipboard");
    } catch {
      showToast("Clipboard permission blocked by browser");
    }
  };

  const exportScheduleCardPng = async () => {
    if (!sortedPickedSessions.length) {
      showToast("Pick sessions first to export your personal card");
      return;
    }

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const width = 1200;
      const padX = 72;
      const contentWidth = width - padX * 2;
      const tempCanvas = document.createElement("canvas");
      const mctx = tempCanvas.getContext("2d");
      if (!mctx) return;

      let calcY = 278;
      const groupedDays = SUMMIT_DAYS.map((D) => ({
        meta: D,
        items: sortedPickedSessions.filter((s) => s.day === D.day),
      })).filter((g) => g.items.length > 0);

      for (const grp of groupedDays) {
        calcY += 56;
        for (const item of grp.items) {
          mctx.font = '700 26px "Manrope", Arial, sans-serif';
          const titleLines = wrapCanvasText(mctx, item.title, contentWidth - 220);
          const subText = [
            getExportTrackLabel(item),
            item.format,
            item.flagship ? "Flagship Session" : "",
            item.inviteNote || "",
          ]
            .filter(Boolean)
            .join(" — ");
          mctx.font = '500 17px "Manrope", Arial, sans-serif';
          const subLines = wrapCanvasText(mctx, subText, contentWidth - 220);
          calcY += Math.max(58, titleLines.length * 34 + subLines.length * 24 + 28);
        }
        calcY += 24;
      }

      const height = Math.max(760, calcY + 95);
      const scale = 2;
      const canvas = document.createElement("canvas");
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(scale, scale);

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, width, height);

      const headerGrad = ctx.createLinearGradient(0, 0, width, 236);
      headerGrad.addColorStop(0, "#A42135");
      headerGrad.addColorStop(0.65, "#4E1939");
      headerGrad.addColorStop(1, "#142A50");
      ctx.fillStyle = headerGrad;
      ctx.fillRect(0, 0, width, 236);

      ctx.fillStyle = "#FCE09B";
      ctx.fillRect(0, 236, width, 4);

      ctx.fillStyle = "#FCE09B";
      ctx.font = '600 18px "Manrope", Arial, sans-serif';
      ctx.fillText(
        "BENNOVATE 5.0  |  BENNETT UNIVERSITY, DELHI NCR  |  24–27 FEBRUARY 2027",
        padX,
        66
      );

      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 50px "Manrope", Arial, sans-serif';
      ctx.fillText("My Personal Summit Pass", padX, 134);

      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.font = '400 22px "Manrope", Arial, sans-serif';
      ctx.fillText(
        `${sortedPickedSessions.length} ${
          sortedPickedSessions.length === 1 ? "session" : "sessions"
        } scheduled  |  ~${totalPickedHours} hours  |  All timings in IST`,
        padX,
        186
      );

      let y = 290;
      for (const grp of groupedDays) {
        ctx.fillStyle = "#A42135";
        ctx.font = '800 26px "Manrope", Arial, sans-serif';
        ctx.fillText(`${grp.meta.label} — ${grp.meta.date}`, padX, y);

        ctx.fillStyle = "#E4E4E7";
        ctx.fillRect(padX, y + 14, contentWidth, 1.5);
        y += 52;

        for (const item of grp.items) {
          ctx.fillStyle = "#142A50";
          ctx.font = '700 22px "Manrope", Arial, sans-serif';
          ctx.fillText(item.timingLabel, padX, y);

          ctx.fillStyle = "#101828";
          ctx.font = '700 26px "Manrope", Arial, sans-serif';
          const titleLines = wrapCanvasText(ctx, item.title, contentWidth - 220);
          titleLines.forEach((line, li) => {
            ctx.fillText(line, padX + 215, y + li * 34);
          });

          const subText = [
            getExportTrackLabel(item),
            item.format,
            item.flagship ? "Flagship Session" : "",
            item.inviteNote || "",
          ]
            .filter(Boolean)
            .join(" — ");

          const subY = y + titleLines.length * 34 - 4;
          ctx.fillStyle = "#475467";
          ctx.font = '500 17px "Manrope", Arial, sans-serif';
          const subLines = wrapCanvasText(ctx, subText, contentWidth - 220);
          subLines.forEach((line, si) => {
            ctx.fillText(line, padX + 215, subY + si * 24);
          });

          y = subY + subLines.length * 24 + 18;
        }
        y += 22;
      }

      ctx.fillStyle = "#E4E4E7";
      ctx.fillRect(padX, height - 68, contentWidth, 1);
      ctx.fillStyle = "#475467";
      ctx.font = '500 16px "Manrope", Arial, sans-serif';
      ctx.fillText(
        "School of Inclusive Entrepreneurship (CIE), Bennett University (The Times Group)",
        padX,
        height - 34
      );

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = url;
      link.download = "bennovate-5-personal-schedule.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Exported your personal schedule card (PNG)");
    } catch {
      showToast("Could not export schedule image");
    }
  };

  // Filtered Sessions for Unified List & Matrix Views
  const filteredUnifiedSessions = useMemo(() => {
    const words = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return ALL_SUMMIT_SESSIONS.filter((s) => {
      if (agendaStream !== "all" && s.agenda !== agendaStream) return false;
      if (activeDay !== "all") {
        if (s.day === "all") {
          // Concurrent 3-day expo stalls run on Days 1-3 (not Day 0 evening gala)
          if (activeDay === 0) return false;
        } else if (s.day !== activeDay) {
          return false;
        }
      }
      if (trackFilter === "main" && s.track !== "main") return false;
      if (trackFilter === "breakouts" && s.track !== "breakout") return false;
      if (themeFilter !== "all" && s.theme !== themeFilter) return false;
      if (formatFilter !== "all" && s.format !== formatFilter) return false;
      if (flagshipOnly && !s.flagship) return false;
      if (myPicksOnly && !pickSet.has(s.id)) return false;

      if (words.length > 0) {
        const hay = `${s.title} ${s.theme} ${s.format} ${s.summary} ${s.timingLabel}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
  }, [
    agendaStream,
    activeDay,
    trackFilter,
    themeFilter,
    formatFilter,
    flagshipOnly,
    myPicksOnly,
    searchQuery,
    pickSet,
  ]);

  // Delegate Split Pane filtered sessions (for Split View left column)
  const effectiveSplitDay: 0 | 1 | 2 | 3 = activeDay === "all" ? 1 : activeDay;
  const currentDayMeta =
    SUMMIT_DAYS.find((d) => d.day === effectiveSplitDay) || SUMMIT_DAYS[1];

  const filteredSplitDelegateSessions = useMemo(() => {
    const words = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return DELEGATE_SESSIONS.filter((s) => s.day === effectiveSplitDay)
      .filter((s) => {
        if (trackFilter === "main") return s.track === "main";
        if (trackFilter === "breakouts") return s.track === "breakout";
        return true;
      })
      .filter((s) => themeFilter === "all" || s.theme === themeFilter)
      .filter((s) => formatFilter === "all" || s.format === formatFilter)
      .filter((s) => !flagshipOnly || s.flagship)
      .filter((s) => !myPicksOnly || pickSet.has(s.id))
      .filter((s) =>
        words.every((w) =>
          `${s.title} ${s.theme} ${s.format} ${s.summary}`
            .toLowerCase()
            .includes(w)
        )
      );
  }, [
    effectiveSplitDay,
    trackFilter,
    themeFilter,
    formatFilter,
    flagshipOnly,
    myPicksOnly,
    searchQuery,
    pickSet,
  ]);

  const timeGroups = useMemo(() => {
    const map = new Map<
      string,
      {
        start: string;
        end: string;
        mainItems: UnifiedSummitSession[];
        breakoutItems: UnifiedSummitSession[];
      }
    >();

    for (const s of filteredSplitDelegateSessions) {
      const startKey = s.startTime || "09:30";
      if (!map.has(startKey)) {
        map.set(startKey, {
          start: startKey,
          end: s.endTime || "",
          mainItems: [],
          breakoutItems: [],
        });
      }
      const group = map.get(startKey)!;
      if (s.track === "main") group.mainItems.push(s);
      else group.breakoutItems.push(s);
    }

    return Array.from(map.values());
  }, [filteredSplitDelegateSessions]);

  // Matrix Rows for Desktop Timetable Matrix View
  const matrixRows = useMemo(() => {
    const targetDay: 0 | 1 | 2 | 3 = activeDay === "all" ? 1 : activeDay;
    const dayItems = filteredUnifiedSessions.filter(
      (s) => s.day === targetDay || (targetDay !== 0 && s.day === "all")
    );
    const map = new Map<
      string,
      {
        slotKey: string;
        label: string;
        main: UnifiedSummitSession[];
        breakouts: UnifiedSummitSession[];
        expo: UnifiedSummitSession[];
      }
    >();

    for (const s of dayItems) {
      const key = s.startTime || "Flexible / TBD";
      if (!map.has(key)) {
        map.set(key, {
          slotKey: key,
          label: s.startTime
            ? s.endTime === "onwards"
              ? `${s.startTime} onwards`
              : s.endTime
                ? `${s.startTime} – ${s.endTime}`
                : s.startTime
            : "Timing To Be Published",
          main: [],
          breakouts: [],
          expo: [],
        });
      }
      const bucket = map.get(key)!;
      if (s.agenda === "expo") bucket.expo.push(s);
      else if (s.track === "main") bucket.main.push(s);
      else bucket.breakouts.push(s);
    }

    return Array.from(map.values()).sort((a, b) =>
      a.slotKey.localeCompare(b.slotKey)
    );
  }, [filteredUnifiedSessions, activeDay]);

  const resetFiltersWithoutLosingDay = () => {
    setTrackFilter("all");
    setThemeFilter("all");
    setFormatFilter("all");
    setFlagshipOnly(false);
    setMyPicksOnly(false);
    setSearchQuery("");
  };

  const hasActiveFilters =
    trackFilter !== "all" ||
    themeFilter !== "all" ||
    formatFilter !== "all" ||
    flagshipOnly ||
    myPicksOnly ||
    searchQuery.trim().length > 0;

  const handleLeftBodyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setLeftScrollProgress(
      max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0
    );
  };

  const expandedSet = useMemo(() => new Set(expandedIds), [expandedIds]);
  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openBreakoutSlotSet = useMemo(
    () => new Set(openBreakoutSlots),
    [openBreakoutSlots]
  );
  const toggleBreakoutSlot = (slotStart: string) => {
    const key = `${effectiveSplitDay}-${slotStart}`;
    setOpenBreakoutSlots((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const forceBreakoutsExpanded =
    trackFilter === "breakouts" ||
    searchQuery.trim().length > 0 ||
    flagshipOnly ||
    myPicksOnly ||
    themeFilter !== "all" ||
    formatFilter !== "all";

  const renderActionControl = (s: UnifiedSummitSession) => {
    if (s.day === 0) return null;
    const isPicked = pickSet.has(s.id);
    if (s.accessKind === "open") {
      return (
        <button
          type="button"
          onClick={() => togglePick(s)}
          aria-pressed={isPicked}
          className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors duration-200 cursor-pointer border whitespace-nowrap ${
            isPicked
              ? "bg-[#0D6466] border-[#0D6466] text-white"
              : "border-[#A42135] dark:border-rose-400 text-[#A42135] dark:text-rose-400 hover:bg-[#A42135] hover:text-white dark:hover:bg-rose-500 dark:hover:border-rose-500 dark:hover:text-white"
          }`}
        >
          {isPicked ? "Added" : "+ Add"}
        </button>
      );
    }
    if (s.accessKind === "closed") {
      return (
        <span className="shrink-0 text-[13px] font-semibold text-[#A42135] dark:text-rose-400 whitespace-nowrap">
          Invite-only
        </span>
      );
    }
    if (s.accessKind === "booked") {
      return (
        <span className="shrink-0 text-[13px] font-semibold text-[#142A50] dark:text-[#6FC4E3] whitespace-nowrap">
          Pre-booked 1:1
        </span>
      );
    }
    return null;
  };

  const renderSessionItem = (
    s: UnifiedSummitSession,
    variant: "main" | "breakout"
  ) => {
    const isPicked = pickSet.has(s.id);
    const isExpanded = expandedSet.has(s.id);
    const isMain = variant === "main";

    const articleClass = isMain
      ? "py-2 first:pt-0 last:pb-0"
      : "py-3.5 border-b border-[#E2E6EE] dark:border-zinc-800/70";

    const titleClass = isMain
      ? `tracking-[-0.015em] leading-[1.3] transition-colors ${
          s.flagship
            ? "text-[17px] sm:text-[19.5px] font-extrabold text-[#A42135] dark:text-rose-400"
            : isPicked
              ? "text-[17px] sm:text-[18.5px] font-bold text-[#0D6466] dark:text-[#6FC4E3]"
              : "text-[17px] sm:text-[18.5px] font-bold text-[#101828] dark:text-white group-hover:text-[#A42135] dark:group-hover:text-rose-400"
        }`
      : `text-[15.5px] sm:text-[16.5px] font-bold tracking-[-0.01em] leading-[1.35] transition-colors ${
          isPicked
            ? "text-[#0D6466] dark:text-[#6FC4E3]"
            : "text-[#101828] dark:text-white group-hover:text-[#142A50] dark:group-hover:text-[#6FC4E3]"
        }`;

    const HeadingTag = isMain ? "h4" : "h5";

    return (
      <article key={s.id} className={articleClass}>
        <div
          className={`flex items-start justify-between ${
            isMain ? "gap-4" : "gap-3"
          }`}
        >
          <button
            type="button"
            onClick={() => toggleExpand(s.id)}
            aria-expanded={isExpanded}
            className="flex-1 min-w-0 flex items-start gap-2 text-left cursor-pointer group focus:outline-none focus-visible:underline"
          >
            <HeadingTag className={titleClass}>{s.title}</HeadingTag>
            <ChevronDown
              size={isMain ? 18 : 16}
              aria-hidden="true"
              className={`shrink-0 mt-1 text-[#475467] group-hover:text-[#101828] dark:group-hover:text-zinc-200 transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {renderActionControl(s)}
        </div>

        <div
          className="agenda-dropdown"
          data-open={isExpanded}
          aria-hidden={!isExpanded}
        >
          <div className="agenda-dropdown-inner">
            <div
              className={`mt-2.5 pt-2.5 border-t border-[#F0F2F6] dark:border-zinc-800/80 space-y-2 ${
                isMain ? "max-w-3xl" : ""
              }`}
            >
              <p className="text-[13px] font-medium text-[#475467] dark:text-zinc-400">
                {[s.format, s.theme].filter(Boolean).join(" — ")}
              </p>
              <p className="text-[15px] text-[#344054] dark:text-zinc-300 leading-relaxed">
                {s.summary}
              </p>
              {s.inviteNote && (
                <p className="text-[13px] font-semibold text-[#A42135] dark:text-rose-400">
                  {s.inviteNote}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href={`/events/Bennovate/programme/session/${s.slug}`}
                  className="text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4 hover:text-[#A42135]"
                >
                  Open session details
                </Link>
                <button
                  type="button"
                  onClick={() => downloadSessionIcs(s)}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#475467] dark:text-zinc-300 hover:text-[#101828] dark:hover:text-white cursor-pointer"
                >
                  <Calendar size={14} aria-hidden="true" />
                  <span>Add to calendar (.ics)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="programme-explorer"
      className="pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]"
    >
      <div className="max-w-[1440px] mx-auto space-y-8 sm:space-y-10">
        {/* Top Masthead & Delegate Lanyard Pass */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-6 border-b border-[#E2E6EE] dark:border-zinc-800">
          <div data-bv-hero="stagger" className="lg:col-span-7 min-w-0 space-y-4">
            <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
              Summit Agenda &amp; Expo
            </h1>
            <p data-bv-hero-item="" className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
              Scheduled from 24 to 27 February 2027 at Bennett University, Delhi NCR (all timings in IST). Switch between Full Agenda, Delegate, and Expo and Competition below.
            </p>
            <p data-bv-hero-item="" className="text-[14px] text-[#475467] dark:text-zinc-400">
              {SCHEDULE_UPDATED_AT}. Add open sessions to build your personal pass.
            </p>
          </div>

          {/* Preserved Interactive Delegate Lanyard Pass Badge */}
          <aside
            data-bv-hero="stagger"
            aria-label="My personal Bennovate schedule pass"
            className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end"
          >
            <div className="agenda-lanyard-pass mx-auto lg:mx-0 w-full max-w-[460px] rounded-3xl bg-white dark:bg-[#0E1624] border border-[#D0D5DD] dark:border-zinc-800 shadow-[0_14px_38px_-16px_rgba(9,20,38,0.12)] pt-8 pb-5 px-5 sm:px-6 space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="text-[13px] font-medium text-[#475467] dark:text-zinc-400 block">
                    Delegate Pass
                  </span>
                  <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#A42135] dark:text-rose-400 mt-0.5 tracking-tight">
                    My Bennovate Schedule
                  </h2>
                </div>

                <div className="text-right">
                  <span className="text-[38px] sm:text-[46px] font-extrabold text-[#0D6466] dark:text-[#6FC4E3] leading-none tabular-nums block">
                    {sortedPickedSessions.length}
                  </span>
                  <span className="text-[13px] text-[#475467] dark:text-zinc-400 block mt-0.5">
                    {sortedPickedSessions.length === 1 ? "session" : "sessions"}
                    {sortedPickedSessions.length > 0 ? `, ${totalPickedHours} hrs` : ""}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {SUMMIT_DAYS.filter((D) => D.day !== 0).map((D) => {
                  const openSlots = Array.from(
                    new Set(
                      DELEGATE_SESSIONS.filter(
                        (s) => s.day === D.day && s.accessKind === "open"
                      ).map(slotKeyOf)
                    )
                  );
                  const pickedSlots = new Set(
                    sortedPickedSessions
                      .filter((s) => s.agenda === "delegate" && s.day === D.day)
                      .map(slotKeyOf)
                  );

                  return (
                    <div
                      key={D.day}
                      className="grid grid-cols-[110px_minmax(0,1fr)_auto] items-center gap-2 text-[13px]"
                    >
                      <span className="font-semibold text-[#101828] dark:text-zinc-200 truncate">
                        {D.day === 0 ? "Pre-Gala" : D.label} ({D.shortLabel})
                      </span>

                      <div
                        className="min-w-0 flex items-center gap-1 flex-wrap"
                        aria-hidden="true"
                      >
                        {openSlots.map((k) => (
                          <span
                            key={k}
                            className="agenda-punch-hole shrink-0"
                            data-active={pickedSlots.has(k)}
                          />
                        ))}
                      </div>

                      <span className="text-[12.5px] text-[#475467] dark:text-zinc-400 tabular-nums whitespace-nowrap">
                        {pickedSlots.size}/{openSlots.length}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-[#0D6466] hover:bg-[#094D4F] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  View my schedule
                </button>
                <button
                  type="button"
                  onClick={exportScheduleCardPng}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Export Card (PNG)
                </button>
                <button
                  type="button"
                  onClick={copySchedule}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-[#F5F6F8] dark:bg-zinc-800 hover:bg-[#E2E6EE] dark:hover:bg-zinc-700 text-[#101828] dark:text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Copy list
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Highlight Banner for Wednesday, 24 February 2027 Pre-Summit Gala */}
        <div data-bv-reveal="card-lift" className="rounded-tl-[2rem] sm:rounded-tl-[2.75rem] rounded-br-[2rem] sm:rounded-br-[2.75rem] rounded-tr-xl rounded-bl-xl overflow-hidden bg-gradient-to-r from-[#8E1529] via-[#51173A] to-[#13264D] text-white border border-[#F2CA85]/45 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-3 h-40 sm:h-48 lg:h-auto lg:min-h-[146px] overflow-hidden reg-img-diagonal-panel bg-[#380B1A]">
            <img
              src="/assets/Bennovate/passes/vip-lounge-gala.jpg"
              alt="Delegates gathering at the candlelit Pre-Summit Welcome Gala reception"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-4 px-5 sm:px-7 py-5 flex flex-col justify-center space-y-1.5">
            <span className="text-[13.5px] font-bold text-[#FCE09B] block">
              {SUMMIT_DAYS[0].date}
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-white leading-tight tracking-tight">
              {SUMMIT_DAYS[0].theme}
            </h2>
            <p className="text-[14.5px] text-rose-50/95 font-normal leading-relaxed">
              {SUMMIT_DAYS[0].question}
            </p>
          </div>

          <div className="lg:col-span-5 px-5 sm:px-7 lg:pr-10 pb-5 pt-2 lg:py-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5 items-start">
            {DELEGATE_SESSIONS.filter(
              (s) => s.day === 0 && s.accessKind === "open"
            ).map((slot) => (
              <div
                key={slot.id}
                className="space-y-1 border-t border-[#FCE09B]/60 pt-2"
              >
                <span className="bv-meta text-[#FCE09B] font-bold block">
                  {slot.timingLabel}
                </span>
                <Link
                  href={`/events/Bennovate/programme/session/${slot.slug}`}
                  className="text-[14.5px] font-bold text-white leading-snug hover:text-[#FCE09B] transition-colors block"
                >
                  {slot.title}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Primary Three-Part Agenda Switcher */}
        <div
          role="tablist"
          aria-label="Agenda sections"
          className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-[#E2E6EE] dark:border-zinc-800 pb-4"
        >
          {(
            [
              { id: "all" as AgendaStream, label: "Full Agenda" },
              { id: "delegate" as AgendaStream, label: "Delegate" },
              { id: "expo" as AgendaStream, label: "Expo and Competition" },
            ]
          ).map((part) => {
            const active = agendaStream === part.id;
            return (
              <button
                key={part.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setAgendaStream(part.id);
                  if (part.id !== "all" && viewMode === "matrix") {
                    setViewMode("split");
                  }
                }}
                className={`min-h-[46px] px-5 sm:px-6 py-2.5 rounded-full text-[14.5px] sm:text-[15px] font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#A42135] text-white shadow-sm"
                    : "bg-[#F5F6F8] dark:bg-zinc-900 text-[#101828] dark:text-zinc-200 border border-[#E2E6EE] dark:border-zinc-700 hover:border-[#A42135]"
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>

        {/* Unified Explorer Control Bar */}
        <div className="space-y-4 pb-4 border-b border-[#E2E6EE] dark:border-zinc-800">
          {/* Row 1: Persistent Day Selector + View Switcher (Desktop) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Persistent Day Selector */}
            <div
              role="group"
              aria-label="Filter by summit day"
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
            >
              {[
                { id: 0 as DayFilter, label: "Pre-Gala (24 Feb)" },
                { id: 1 as DayFilter, label: "Day 1 (25 Feb)" },
                { id: 2 as DayFilter, label: "Day 2 (26 Feb)" },
                { id: 3 as DayFilter, label: "Day 3 (27 Feb)" },
                { id: "all" as DayFilter, label: "All Summit Days" },
              ].map((d) => {
                const active = activeDay === d.id;
                return (
                  <button
                    key={String(d.id)}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setActiveDay(d.id);
                      if (d.id === 0) setTrackFilter("all");
                    }}
                    className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#091426] text-white dark:bg-white dark:text-[#091426]"
                        : "bg-[#F5F6F8] dark:bg-zinc-900 text-[#475467] dark:text-zinc-300 hover:bg-[#E2E6EE] dark:hover:bg-zinc-800"
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop View Mode Switcher */}
            <div
              role="group"
              aria-label="Schedule display layout"
              className="hidden lg:flex items-center gap-1.5 bg-[#F5F6F8] dark:bg-zinc-900 p-1 rounded-full border border-[#E2E6EE] dark:border-zinc-800 self-start"
            >
              {(
                [
                  { id: "split", label: "Split 50/50" },
                  { id: "list", label: "Chronological List" },
                  { id: "matrix", label: "Timetable Matrix" },
                ] as { id: ExplorerView; label: string }[]
              ).map((v) => {
                const active = viewMode === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(v.id)}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-white dark:bg-[#142A50] text-[#101828] dark:text-white shadow-xs"
                        : "text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-white"
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Search + Agenda Stream + Domain/Format Filters (Desktop) & Filter Trigger (Mobile) */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex-1 min-w-[220px] flex items-center gap-2.5 px-4 min-h-[46px] rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#0E1624] focus-within:border-[#142A50] dark:focus-within:border-[#6FC4E3]">
              <Search size={16} className="text-[#475467] shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sessions, topics, or keywords..."
                aria-label="Search all Bennovate 5.0 sessions"
                className="w-full border-0 p-0 shadow-none bg-transparent text-[15px] text-[#101828] dark:text-white placeholder:text-[#647084] focus:ring-0 focus:outline-none"
              />
            </label>

            {/* Mobile Filter Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#0E1624] text-[14px] font-semibold text-[#101828] dark:text-white cursor-pointer"
            >
              <Filter size={16} aria-hidden="true" />
              <span>Filters</span>
            </button>

            {/* Desktop Inline Filter Controls */}
            <div className="hidden lg:flex flex-wrap items-center gap-2.5">
              {viewMode !== "split" && (
                <select
                  aria-label="Filter by programme stream"
                  value={agendaStream}
                  onChange={(e) =>
                    setAgendaStream(e.target.value as AgendaStream)
                  }
                  className="min-h-[46px] px-3.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#0E1624] text-[14px] font-medium text-[#101828] dark:text-white"
                >
                  <option value="all">Full Agenda ({ALL_SUMMIT_SESSIONS.length})</option>
                  <option value="delegate">Delegate ({DELEGATE_SESSIONS.length})</option>
                  <option value="expo">Expo and Competition ({EXPO_SESSIONS.length})</option>
                </select>
              )}

              <select
                aria-label="Filter by domain or theme"
                value={themeFilter}
                onChange={(e) => setThemeFilter(e.target.value)}
                className="min-h-[46px] max-w-[230px] px-3.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#0E1624] text-[14px] font-medium text-[#101828] dark:text-white"
              >
                <option value="all">All Domains &amp; Themes</option>
                {uniqueThemes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by session format"
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value)}
                className="min-h-[46px] max-w-[210px] px-3.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#0E1624] text-[14px] font-medium text-[#101828] dark:text-white"
              >
                <option value="all">All Formats</option>
                {uniqueFormats.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>

              <button
                type="button"
                aria-pressed={flagshipOnly}
                onClick={() => setFlagshipOnly((v) => !v)}
                className={`min-h-[46px] px-4 rounded-lg border text-[14px] font-semibold transition-colors cursor-pointer ${
                  flagshipOnly
                    ? "bg-[#A42135] border-[#A42135] text-white"
                    : "border-[#D0D5DD] dark:border-zinc-700 text-[#101828] dark:text-zinc-200 hover:bg-[#F5F6F8] dark:hover:bg-zinc-800"
                }`}
              >
                Flagship
              </button>

              <button
                type="button"
                aria-pressed={myPicksOnly}
                onClick={() => setMyPicksOnly((v) => !v)}
                className={`min-h-[46px] px-4 rounded-lg border text-[14px] font-semibold transition-colors cursor-pointer ${
                  myPicksOnly
                    ? "bg-[#0D6466] border-[#0D6466] text-white"
                    : "border-[#D0D5DD] dark:border-zinc-700 text-[#101828] dark:text-zinc-200 hover:bg-[#F5F6F8] dark:hover:bg-zinc-800"
                }`}
              >
                My Picks ({picks.length})
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFiltersWithoutLosingDay}
                  className="min-h-[46px] px-3 text-[14px] font-semibold text-[#A42135] dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* VIEW 1: FULL AGENDA (50/50 SPLIT) / DELEGATE / EXPO ONLY  */}
        {/* ========================================================= */}
        {viewMode === "split" && (
          <div
            key={agendaStream}
            className={`bv-panel-enter ${
              agendaStream === "all"
                ? "grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch"
                : "grid grid-cols-1 items-stretch"
            }`}
          >
            {/* LEFT CARD: DELEGATE SUMMIT AGENDA (Hidden in Expo and Competition tab) */}
            {agendaStream !== "expo" && (
            <div
              role="region"
              aria-label="Delegate Summit three-day agenda"
              className="flex flex-col h-[80svh] min-h-[540px] max-h-[700px] lg:h-[clamp(620px,76vh,780px)] lg:max-h-none min-w-0 rounded-3xl border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#070B12] shadow-[0_12px_36px_-10px_rgba(9,20,38,0.1)] overflow-hidden"
            >
              <div
                ref={leftMobileScrollRef}
                onScroll={handleLeftBodyScroll}
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden lg:flex lg:flex-col"
              >
                <header className="lg:shrink-0 bg-transparent">
                  <div className="px-5 sm:px-8 pt-6 sm:pt-7 pb-4">
                    <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828] dark:text-white tracking-[-0.025em] leading-[1.15]">
                      Delegate Summit Agenda
                    </h2>
                    <p className="text-[14px] text-[#475467] dark:text-zinc-400 font-normal mt-1.5 leading-relaxed">
                      Open to Early Bird, Regular, and VIP pass holders across three summit days.
                    </p>
                  </div>

                  {/* Track Sub-Filter Row */}
                  <div className="px-5 sm:px-8 py-3 border-y border-[#E2E6EE] dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
                    <div className="flex items-center gap-4">
                      {effectiveSplitDay !== 0 &&
                        (
                          [
                            { id: "all", label: "All Sessions" },
                            { id: "main", label: "Main Stage" },
                            { id: "breakouts", label: "Breakouts" },
                          ] as { id: TrackFilter; label: string }[]
                        ).map((tab) => {
                          const active = trackFilter === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setTrackFilter(tab.id)}
                              aria-pressed={active}
                              className={`whitespace-nowrap font-semibold cursor-pointer transition-colors ${
                                active
                                  ? "text-[#101828] dark:text-white underline decoration-[#A42135] decoration-2 underline-offset-4"
                                  : "text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-zinc-200"
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                    </div>

                    <span className="text-[13px] font-medium text-[#475467] dark:text-zinc-400 tabular-nums">
                      {filteredSplitDelegateSessions.length} sessions
                    </span>
                  </div>

                  <div
                    className="h-[2px] w-full bg-[#F5F6F8] dark:bg-zinc-800 overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full origin-left bg-[#A42135] dark:bg-rose-500 transition-transform duration-75"
                      style={{ transform: `scaleX(${leftScrollProgress})` }}
                    />
                  </div>
                </header>

                <div
                  ref={leftScrollRef}
                  onScroll={handleLeftBodyScroll}
                  data-lenis-prevent
                  className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto px-5 sm:px-8 pb-8"
                >
                  <div className="lg:sticky lg:top-0 z-10 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-white/95 dark:bg-[#070B12]/95 lg:backdrop-blur-xs border-b border-[#E2E6EE] dark:border-zinc-800/80 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15.5px] font-bold text-[#101828] dark:text-white tracking-tight">
                      {currentDayMeta.day === 0
                        ? currentDayMeta.theme
                        : `${currentDayMeta.label}: ${currentDayMeta.theme}`}
                    </h3>
                    {currentDayMeta.question && currentDayMeta.day !== 0 && (
                      <span className="text-[13px] text-[#475467] dark:text-zinc-400 font-normal">
                        {currentDayMeta.question}
                      </span>
                    )}
                  </div>

                  {timeGroups.length === 0 ? (
                    <div className="py-12 space-y-3">
                      <p className="text-[15.5px] text-[#475467] dark:text-zinc-400">
                        No sessions match these filters on {currentDayMeta.label}.
                      </p>
                      <button
                        type="button"
                        onClick={resetFiltersWithoutLosingDay}
                        className="text-[14px] font-semibold text-[#A42135] underline underline-offset-4 cursor-pointer"
                      >
                        Reset filters while keeping {currentDayMeta.label} selected
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-[#E2E6EE] dark:divide-zinc-800/75">
                      {timeGroups.map((group) => {
                        const totalConcurrent =
                          group.mainItems.length + group.breakoutItems.length;
                        const hasMain = group.mainItems.length > 0;
                        const hasBreakouts = group.breakoutItems.length > 0;
                        const slotKey = `${effectiveSplitDay}-${group.start}`;
                        const isBreakoutOpen =
                          forceBreakoutsExpanded ||
                          openBreakoutSlotSet.has(slotKey);
                        const pickedBreakout = group.breakoutItems.find((b) =>
                          pickSet.has(b.id)
                        );

                        return (
                          <div key={slotKey} className="agenda-slot py-4 space-y-2.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <time className="bv-meta font-semibold text-[#101828] dark:text-zinc-100">
                                  {group.end === "onwards"
                                    ? `${group.start} onwards`
                                    : group.end
                                      ? `${group.start} to ${group.end}`
                                      : group.start}{" "}
                                  IST
                                </time>
                                {hasMain && (
                                  <span className="text-[#475467] dark:text-zinc-400 font-normal">
                                    {getTimelineKicker(group.mainItems[0])}
                                  </span>
                                )}
                              </div>

                              {totalConcurrent > 1 && (
                                <span className="text-[#475467] dark:text-zinc-400 font-normal">
                                  {totalConcurrent} parallel sessions
                                </span>
                              )}
                            </div>

                            {hasMain && (
                              <div className="divide-y divide-[#F0F2F6] dark:divide-zinc-800/60">
                                {group.mainItems.map((s) =>
                                  renderSessionItem(s, "main")
                                )}
                              </div>
                            )}

                            {hasBreakouts && (
                              <div className={hasMain ? "pt-2.5" : ""}>
                                {!forceBreakoutsExpanded ? (
                                  <button
                                    type="button"
                                    onClick={() => toggleBreakoutSlot(group.start)}
                                    aria-expanded={isBreakoutOpen}
                                    className="w-full min-h-[38px] flex flex-wrap items-center justify-between gap-2 py-1 text-left cursor-pointer group focus:outline-none focus-visible:underline"
                                  >
                                    <span className="text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3]">
                                      Parallel opt-in sessions ({group.breakoutItems.length})
                                      {pickedBreakout
                                        ? ` — Selected: ${pickedBreakout.title}`
                                        : ""}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#475467] dark:text-zinc-400 group-hover:text-[#101828] dark:group-hover:text-white transition-colors">
                                      {isBreakoutOpen
                                        ? "Hide"
                                        : `View ${group.breakoutItems.length}`}
                                      <ChevronDown
                                        size={15}
                                        aria-hidden="true"
                                        className={`transition-transform duration-300 ${
                                          isBreakoutOpen ? "rotate-180" : ""
                                        }`}
                                      />
                                    </span>
                                  </button>
                                ) : (
                                  <span className="text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] block mb-1">
                                    Parallel opt-in sessions ({group.breakoutItems.length})
                                  </span>
                                )}

                                <div
                                  className="agenda-dropdown"
                                  data-open={isBreakoutOpen}
                                  aria-hidden={!isBreakoutOpen}
                                >
                                  <div className="agenda-dropdown-inner">
                                    <div className="pt-1.5 divide-y divide-[#E2E6EE] dark:divide-zinc-800/65">
                                      {group.breakoutItems.map((s) =>
                                        renderSessionItem(s, "breakout")
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <footer className="shrink-0 px-5 sm:px-8 py-4 border-t border-[#E2E6EE] dark:border-zinc-800 bg-transparent flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[14.5px] font-bold text-[#101828] dark:text-white truncate">
                    {effectiveSplitDay === 3
                      ? "Sunday Cultural Excursion"
                      : "Personal Summit Schedule"}
                  </p>
                  <p className="hidden sm:block text-[13px] text-[#475467] dark:text-zinc-400 font-normal">
                    {effectiveSplitDay === 3
                      ? CULTURAL_EXTENSION.description
                      : "Your pass includes main summit plenaries and three-day access to the Expo hall."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[13.5px] font-semibold transition-colors cursor-pointer shrink-0"
                >
                  View personal pass ({sortedPickedSessions.length})
                </button>
              </footer>
            </div>
            )}

            {/* RIGHT CARD: EXPO & COMPETITION TRACK (Hidden in Delegate tab) */}
            {agendaStream !== "delegate" && (
            <div className="h-[80svh] min-h-[540px] max-h-[700px] lg:h-[clamp(620px,76vh,780px)] lg:max-h-none min-w-0 flex flex-col rounded-3xl border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#070B12] shadow-[0_12px_36px_-10px_rgba(9,20,38,0.1)] overflow-hidden">
              <BennovateExpoPane externalSearchQuery={searchQuery} />
            </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: UNIFIED CHRONOLOGICAL LIST VIEW                   */}
        {/* ========================================================= */}
        {viewMode === "list" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#475467] dark:text-zinc-400">
              <span>
                Showing <strong className="text-[#101828] dark:text-white">{filteredUnifiedSessions.length}</strong> sessions in chronological order (Asia/Kolkata IST)
              </span>
            </div>

            {filteredUnifiedSessions.length === 0 ? (
              <div className="py-16 border-y border-[#E2E6EE] dark:border-zinc-800 space-y-3">
                <p className="text-[17px] font-semibold text-[#101828] dark:text-white">
                  No sessions match your active filters.
                </p>
                <p className="text-[15px] text-[#475467] dark:text-zinc-400">
                  Clear topic or format filters while retaining your selected summit day.
                </p>
                <button
                  type="button"
                  onClick={resetFiltersWithoutLosingDay}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#091426] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E6EE] dark:divide-zinc-800 border-t border-b border-[#E2E6EE] dark:border-zinc-800">
                {filteredUnifiedSessions.map((s) => {
                  const isPicked = pickSet.has(s.id);
                  return (
                    <article
                      key={s.id}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                    >
                      <div className="md:col-span-3 space-y-1">
                        <time className="bv-meta font-semibold text-[#142A50] dark:text-[#6FC4E3] block">
                          {s.timingLabel} {s.agenda === "delegate" ? "IST" : ""}
                        </time>
                        <p className="text-[13px] font-medium text-[#475467] dark:text-zinc-400">
                          {s.dateLabel}
                        </p>
                        <p className="text-[13px] text-[#475467] dark:text-zinc-400">
                          {s.agenda === "delegate"
                            ? s.track === "main"
                              ? "Delegate Summit — Main Stage"
                              : "Delegate Summit — Breakout"
                            : `Expo & Competition — ${s.format}`}
                        </p>
                      </div>

                      <div className="md:col-span-7 space-y-2">
                        <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                          <span className="text-[#475467] dark:text-zinc-400">
                            {s.theme}
                          </span>
                          {s.flagship && (
                            <span className="text-[#A42135] dark:text-rose-400">
                              Flagship Session
                            </span>
                          )}
                          {s.status === "tentative" && (
                            <span className="text-[#475467] dark:text-zinc-400">
                              Timing Tentative
                            </span>
                          )}
                        </div>

                        <h3 className="text-[19px] sm:text-[21px] font-bold tracking-tight leading-snug">
                          <Link
                            href={`/events/Bennovate/programme/session/${s.slug}`}
                            className={`hover:text-[#A42135] dark:hover:text-rose-400 transition-colors ${
                              isPicked
                                ? "text-[#0D6466] dark:text-[#6FC4E3]"
                                : "text-[#101828] dark:text-white"
                            }`}
                          >
                            {s.title}
                          </Link>
                        </h3>

                        <p className="text-[15.5px] text-[#475467] dark:text-zinc-300 leading-relaxed">
                          {s.summary}
                        </p>

                        <div className="pt-1 flex flex-wrap items-center gap-5 text-[14px]">
                          <Link
                            href={`/events/Bennovate/programme/session/${s.slug}`}
                            className="font-semibold text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4 hover:text-[#A42135]"
                          >
                            Session details
                          </Link>
                          <button
                            type="button"
                            onClick={() => downloadSessionIcs(s)}
                            className="font-medium text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-white cursor-pointer"
                          >
                            Add to calendar (.ics)
                          </button>
                        </div>
                      </div>

                      <div className="md:col-span-2 flex md:flex-col md:items-end justify-between gap-2">
                        {renderActionControl(s)}
                        <span className="text-[12.5px] text-[#475467] dark:text-zinc-400">
                          {s.accessLabel}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 3: DESKTOP TIMETABLE MATRIX VIEW                     */}
        {/* ========================================================= */}
        {viewMode === "matrix" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="bv-h3 text-[#101828] dark:text-white">
                Simultaneous Programme Matrix — {currentDayMeta.label} ({currentDayMeta.shortLabel})
              </h2>
              <span className="text-[13.5px] text-[#475467] dark:text-zinc-400">
                Parallel halls &amp; arenas synchronized in IST
              </span>
            </div>

            <div className="overflow-x-auto border border-[#D0D5DD] dark:border-zinc-800 rounded-xl">
              <table className="w-full text-left border-collapse min-w-[960px]">
                <thead>
                  <tr className="bg-[#091426] text-white text-[13.5px] font-bold">
                    <th className="py-4 px-5 w-[15%]">Time (IST)</th>
                    <th className="py-4 px-5 w-[28%]">Main Stage (Delegate Summit)</th>
                    <th className="py-4 px-5 w-[32%]">Parallel Opt-In Breakouts</th>
                    <th className="py-4 px-5 w-[25%]">Expo &amp; Competition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EE] dark:divide-zinc-800 text-[14.5px]">
                  {matrixRows.map((row) => (
                    <tr
                      key={row.slotKey}
                      className="align-top bg-white dark:bg-[#070B12]"
                    >
                      <td className="py-5 px-5 bv-meta font-semibold text-[#142A50] dark:text-[#6FC4E3] bg-[#F5F6F8] dark:bg-[#0E1624]">
                        {row.label}
                      </td>
                      <td className="py-5 px-5 space-y-4">
                        {row.main.length === 0 ? (
                          <span className="text-[13px] text-[#647084]">—</span>
                        ) : (
                          row.main.map((s) => (
                            <div key={s.id} className="space-y-1.5">
                              <Link
                                href={`/events/Bennovate/programme/session/${s.slug}`}
                                className={`block font-bold leading-snug hover:underline ${
                                  s.flagship
                                    ? "text-[#A42135] dark:text-rose-400"
                                    : "text-[#101828] dark:text-white"
                                }`}
                              >
                                {s.title}
                              </Link>
                              <p className="text-[12.5px] text-[#475467] dark:text-zinc-400">
                                {s.format} — {s.accessLabel}
                              </p>
                            </div>
                          ))
                        )}
                      </td>
                      <td className="py-5 px-5 space-y-3">
                        {row.breakouts.length === 0 ? (
                          <span className="text-[13px] text-[#647084]">—</span>
                        ) : (
                          row.breakouts.map((s) => (
                            <div
                              key={s.id}
                              className="pb-2.5 border-b last:border-b-0 border-[#F0F2F6] dark:border-zinc-800 space-y-1"
                            >
                              <Link
                                href={`/events/Bennovate/programme/session/${s.slug}`}
                                className="block font-semibold text-[#101828] dark:text-white hover:text-[#A42135] leading-snug"
                              >
                                {s.title}
                              </Link>
                              <p className="text-[12.5px] text-[#475467] dark:text-zinc-400">
                                {s.theme} — {s.accessLabel}
                              </p>
                            </div>
                          ))
                        )}
                      </td>
                      <td className="py-5 px-5 space-y-3 bg-[#FAFBFC] dark:bg-[#0A101B]">
                        {row.expo.length === 0 ? (
                          <span className="text-[13px] text-[#647084]">—</span>
                        ) : (
                          row.expo.map((s) => (
                            <div key={s.id} className="space-y-1">
                              <Link
                                href={`/events/Bennovate/programme/session/${s.slug}`}
                                className="block font-semibold text-[#142A50] dark:text-[#6FC4E3] hover:text-[#A42135] leading-snug"
                              >
                                {s.title}
                              </Link>
                              <p className="text-[12.5px] text-[#475467] dark:text-zinc-400">
                                {s.format}
                              </p>
                            </div>
                          ))
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Transient Notification Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#091426] dark:bg-white text-white dark:text-[#091426] text-[14px] font-semibold shadow-2xl max-w-[92vw] text-center"
        >
          {toastMsg}
        </div>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter summit sessions"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center lg:hidden"
        >
          <div className="w-full max-h-[84vh] bg-white dark:bg-[#0E1624] rounded-t-3xl p-6 overflow-y-auto space-y-5 text-[#101828] dark:text-white">
            <div className="flex items-center justify-between border-b border-[#E2E6EE] dark:border-zinc-800 pb-3">
              <h3 className="text-[20px] font-bold">Filter Programme</h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-[#D0D5DD] dark:border-zinc-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-bold text-[#475467] dark:text-zinc-400 block">
                  View Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`min-h-[44px] rounded-lg border text-[14px] font-semibold ${
                      viewMode === "list"
                        ? "bg-[#091426] text-white border-[#091426]"
                        : "border-[#D0D5DD] dark:border-zinc-700"
                    }`}
                  >
                    Chronological List
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("split")}
                    className={`min-h-[44px] rounded-lg border text-[14px] font-semibold ${
                      viewMode === "split"
                        ? "bg-[#091426] text-white border-[#091426]"
                        : "border-[#D0D5DD] dark:border-zinc-700"
                    }`}
                  >
                    Split Dual Agenda
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mob-theme" className="text-[13px] font-bold text-[#475467] dark:text-zinc-400 block">
                  Domain or Theme
                </label>
                <select
                  id="mob-theme"
                  value={themeFilter}
                  onChange={(e) => setThemeFilter(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#070B12] text-[15px]"
                >
                  <option value="all">All Domains &amp; Themes</option>
                  {uniqueThemes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mob-format" className="text-[13px] font-bold text-[#475467] dark:text-zinc-400 block">
                  Session Format
                </label>
                <select
                  id="mob-format"
                  value={formatFilter}
                  onChange={(e) => setFormatFilter(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-[#070B12] text-[15px]"
                >
                  <option value="all">All Formats</option>
                  {uniqueFormats.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFlagshipOnly((v) => !v)}
                  className={`min-h-[44px] px-4 rounded-lg border text-[14px] font-semibold ${
                    flagshipOnly
                      ? "bg-[#A42135] border-[#A42135] text-white"
                      : "border-[#D0D5DD] dark:border-zinc-700"
                  }`}
                >
                  Flagship Only
                </button>
                <button
                  type="button"
                  onClick={() => setMyPicksOnly((v) => !v)}
                  className={`min-h-[44px] px-4 rounded-lg border text-[14px] font-semibold ${
                    myPicksOnly
                      ? "bg-[#0D6466] border-[#0D6466] text-white"
                      : "border-[#D0D5DD] dark:border-zinc-700"
                  }`}
                >
                  My Picks ({picks.length})
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[#E2E6EE] dark:border-zinc-800">
              <button
                type="button"
                onClick={resetFiltersWithoutLosingDay}
                className="min-h-[46px] px-5 rounded-full border border-[#D0D5DD] dark:border-zinc-700 text-[14px] font-semibold"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 min-h-[46px] rounded-full bg-[#A42135] text-white text-[15px] font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Personal Schedule Modal Sheet */}
      {sheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bennovate-my-schedule-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSheetOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            data-lenis-prevent
            className="mx-auto bg-white dark:bg-[#070B12] text-[#101828] dark:text-white border border-[#D0D5DD] dark:border-zinc-800 rounded-2xl max-w-2xl w-full max-h-[86vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-[#E2E6EE] dark:border-zinc-800 flex items-start justify-between gap-4 shrink-0">
              <div>
                <h3
                  id="bennovate-my-schedule-title"
                  className="text-[24px] sm:text-[28px] font-extrabold tracking-tight"
                >
                  My Bennovate Schedule
                </h3>
                <p className="text-[14px] text-[#475467] dark:text-zinc-400 mt-1">
                  {sortedPickedSessions.length > 0
                    ? `${sortedPickedSessions.length} ${
                        sortedPickedSessions.length === 1 ? "session" : "sessions"
                      } across ${
                        new Set(sortedPickedSessions.map((s) => s.day)).size
                      } summit days (all times IST)`
                    : "No sessions added yet."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close schedule sheet"
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg border border-[#D0D5DD] dark:border-zinc-800 text-[14px] font-semibold hover:bg-[#F5F6F8] dark:hover:bg-zinc-900 cursor-pointer shrink-0"
              >
                Close
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar px-6 sm:px-8 py-5"
            >
              {sortedPickedSessions.length === 0 ? (
                <p className="text-[16px] text-[#475467] dark:text-zinc-300 font-normal py-6 leading-relaxed">
                  Nothing picked yet. Close this sheet and click + Add on any open Main Stage or Parallel Breakout session to build your personal agenda.
                </p>
              ) : (
                <div className="space-y-6">
                  {SUMMIT_DAYS.map((D) => {
                    const dayItems = sortedPickedSessions.filter(
                      (s) => s.day === D.day
                    );
                    if (!dayItems.length) return null;
                    return (
                      <div key={D.day} className="space-y-2.5">
                        <h4 className="text-[18px] font-bold text-[#A42135] dark:text-rose-400">
                          {D.label} — {D.date}
                        </h4>
                        <div className="divide-y divide-[#E2E6EE] dark:divide-zinc-800 border-t border-[#E2E6EE] dark:border-zinc-800">
                          {dayItems.map((s) => (
                            <div
                              key={s.id}
                              className="py-3.5 grid grid-cols-1 sm:grid-cols-[130px_1fr_auto] gap-2 sm:gap-3 items-start"
                            >
                              <span className="bv-meta font-bold text-[#142A50] dark:text-[#6FC4E3] pt-0.5">
                                {s.timingLabel}
                              </span>
                              <div>
                                <Link
                                  href={`/events/Bennovate/programme/session/${s.slug}`}
                                  className={`text-[15.5px] leading-snug hover:underline ${
                                    s.flagship
                                      ? "font-extrabold text-[#A42135] dark:text-rose-400"
                                      : "font-bold text-[#101828] dark:text-white"
                                  }`}
                                >
                                  {s.title}
                                </Link>
                                <p className="text-[13px] text-[#475467] dark:text-zinc-400 mt-0.5">
                                  {getExportTrackLabel(s)}
                                  {s.format ? ` — ${s.format}` : ""}
                                  {s.inviteNote ? ` (${s.inviteNote})` : ""}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => togglePick(s)}
                                aria-label={`Remove ${s.title}`}
                                className="min-h-[36px] px-3 py-1 rounded-lg border border-[#D0D5DD] dark:border-zinc-800 text-[13px] font-medium text-[#475467] dark:text-zinc-300 hover:text-[#101828] dark:hover:text-white cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-[#E2E6EE] dark:border-zinc-800 flex flex-wrap gap-2.5 shrink-0 bg-white dark:bg-[#070B12]">
              <button
                type="button"
                onClick={exportScheduleCardPng}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#A42135] hover:bg-[#8B1528] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Export Card (PNG)
              </button>
              <button
                type="button"
                onClick={copySchedule}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0D6466] hover:bg-[#094D4F] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Copy Schedule Text
              </button>
              {sortedPickedSessions.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllPicks}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5F6F8] dark:bg-zinc-800 hover:bg-[#E2E6EE] dark:hover:bg-zinc-700 text-[#101828] dark:text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5F6F8] dark:bg-zinc-900 hover:bg-[#E2E6EE] dark:hover:bg-zinc-800 text-[#101828] dark:text-zinc-200 text-[14px] font-semibold transition-colors cursor-pointer ml-auto"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
