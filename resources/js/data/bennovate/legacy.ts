export interface ArchivePhotoItem {
  id: string;
  img: string;
  width: number;
  height: number;
  title: string;
  edition?: string;
}

export interface LegacyEditionEntry {
  edition: string;
  year: string;
  title: string;
  summary: string;
  featuredImage: string;
  imageAlt: string;
  officialUrl?: string;
  officialLabel?: string;
  isCurrent?: boolean;
}

export const MASONRY_ARCHIVE_ITEMS: ArchivePhotoItem[] = [
  {
    id: "cashify-keynote",
    img: "/assets/Bennovate/summit-archives/bennovate-cashify-founder-keynote.jpeg",
    width: 1200,
    height: 800,
    title: "From Problems into Scalable Businesses",
    edition: "Bennovate 4.0",
  },
  {
    id: "founders-meet-funders",
    img: "/assets/Bennovate/summit-archives/bennovate-founders-meet-funders.jpeg",
    width: 1200,
    height: 1040,
    title: "Where Founders Meet Funders Panel",
    edition: "Bennovate 4.0",
  },
  {
    id: "ideathon-finals",
    img: "/assets/Bennovate/summit-archives/bennovate-ideathon-stage.jpeg",
    width: 1200,
    height: 780,
    title: "Bennovate National Ideathon",
    edition: "Bennovate 3.0",
  },
  {
    id: "campus-business-bazaar",
    img: "/assets/Bennovate/summit-archives/bennovate-founder-pitch-jury.jpeg",
    width: 1200,
    height: 980,
    title: "Bennovate Boulevard & Business Bazaar",
    edition: "Bennovate 4.0",
  },
  {
    id: "pitch-deck-defense",
    img: "/assets/Bennovate/summit-archives/bennovate-leadership-panel.jpeg",
    width: 1200,
    height: 820,
    title: "Closed-Door Pitch Deck Review",
    edition: "Bennovate 4.0",
  },
  {
    id: "venture-awards-ceremony",
    img: "/assets/Bennovate/summit-archives/bennovate-grand-plenary-hall.jpeg",
    width: 1200,
    height: 1100,
    title: "Grand Felicitation & Venture Awards",
    edition: "Bennovate 4.0",
  },
  {
    id: "spark-tank-expo",
    img: "/assets/Bennovate/summit-archives/bennovate-startup-exhibition-demo.jpeg",
    width: 1200,
    height: 880,
    title: "Spark Tank & Ecosystem Showcase",
    edition: "Bennovate 4.0",
  },
  {
    id: "student-founders-cohort",
    img: "/assets/Bennovate/summit-archives/bennovate-delegates-audience.jpeg",
    width: 1200,
    height: 1020,
    title: "Campus Innovators & Startup Cohort",
    edition: "Bennovate 4.0",
  },
  {
    id: "tech-demo-mentors",
    img: "/assets/Bennovate/summit-archives/bennovate-dignitaries-felicitation.jpeg",
    width: 1200,
    height: 780,
    title: "Hands-on Engineering Prototype Demo",
    edition: "Bennovate 4.0",
  },
  {
    id: "official-summit-launch",
    img: "/assets/Bennovate/summit-archives/bennovate-main-stage-auditorium.jpeg",
    width: 1200,
    height: 1060,
    title: "Official Summit Launch & Dignitary Convening",
    edition: "Bennovate 4.0",
  },
  {
    id: "interactive-delegate-discourse",
    img: "/assets/Bennovate/summit-archives/bennovate-lamp-lighting-ceremony.jpeg",
    width: 1200,
    height: 840,
    title: "Interactive Delegate Q&A Discourse",
    edition: "Bennovate 4.0",
  },
  {
    id: "executive-fireside-chat",
    img: "/assets/Bennovate/summit-archives/bennovate-times-group-inaugural.jpeg",
    width: 1200,
    height: 960,
    title: "Executive Fireside Conversation",
    edition: "Bennovate 3.0",
  },
];

export const VERIFIED_LEGACY_EDITIONS: LegacyEditionEntry[] = [
  {
    edition: "Bennovate 1.0",
    year: "December 2022",
    title: "Where Founders Meet Funders (Inaugural Edition)",
    summary:
      "Inaugural edition held 2–3 December 2022 at Bennett University with support from StartinUP (Government of Uttar Pradesh) and WASME, establishing the university's flagship entrepreneurship summit.",
    featuredImage: "/assets/Bennovate/summit-archives/bennovate-delegates-audience.jpeg",
    imageAlt: "Campus innovators and delegates gathered at Bennett University",
    officialUrl: "https://www.bennett.edu.in/media-center/blog/bennovate-2022-where-founders-meet-funders/",
    officialLabel: "Official BU Coverage (2022)",
  },
  {
    edition: "Bennovate 2.0",
    year: "2023",
    title: "Unfolding Successful Entrepreneurial Potential",
    summary:
      "Expanded the campus startup and D2C ecosystem featuring fireside conversations with founders, venture mentors, and Bennett University student entrepreneurs scaling early-stage companies.",
    featuredImage: "/assets/Bennovate/summit-archives/bennovate-lamp-lighting-ceremony.jpeg",
    imageAlt: "Lamp lighting ceremony during Bennovate at Bennett University",
    officialUrl: "https://www.bennett.edu.in/media-center/blog/bennovate-2-0-unfolding-ways-toward-successful-entrepreneurial-potential/",
    officialLabel: "Official BU Coverage (2023)",
  },
  {
    edition: "Bennovate 3.0",
    year: "November 2024",
    title: "Spark Tank, Sustainability & Founder Discourse",
    summary:
      "Held 22–23 November 2024 uniting university and school innovators across Spark Tank and Spark Tank Jr., sustainability pitches, AI founder keynotes, and investor dialogues.",
    featuredImage: "/assets/Bennovate/summit-archives/bennovate-times-group-inaugural.jpeg",
    imageAlt: "Bennovate 3.0 executive fireside chat moderated on main stage",
    officialUrl: "https://www.bennett.edu.in/innovation-centre/bennovate-2024/",
    officialLabel: "Official BU Event Page (2024)",
  },
  {
    edition: "Bennovate 4.0",
    year: "November 2025",
    title: "Ecosystem Showcase & Angel Discourse",
    summary:
      "Hosted 14–15 November 2025 with Cashify Co-Founder Nakul Kumar, Google for Startups, Fluid Ventures, Soonicorn Ventures, Startup Expo, Ideathon, Spark Tank finals, and Internship Fair.",
    featuredImage: "/assets/Bennovate/summit-archives/bennovate-founders-meet-funders.jpeg",
    imageAlt: "Bennovate 4.0 panel discussion featuring Google for Startups and Turbostar",
    officialUrl: "https://www.bennett.edu.in/innovation-centre/bennovate-2025/",
    officialLabel: "Official BU Event Page (2025)",
  },
  {
    edition: "Bennovate 5.0",
    year: "25–27 February 2027",
    title: "The Global Summit on Inclusive Entrepreneurship & Innovation",
    summary:
      "Elevating the summit into a three-day international institutional assembly convened by India's First School of Inclusive Entrepreneurship across ten domains, 100 startup expo stalls, global pitch finals, and university alliances.",
    featuredImage: "/assets/Bennovate/summit-archives/bennovate-main-stage-auditorium.jpeg",
    imageAlt: "Bennett University academic leadership and trustees launching Bennovate",
    isCurrent: true,
  },
];
