export interface SummitAtAGlanceFact {
  value: string;
  label: string;
  detail: string;
}

export interface DelegationProfile {
  id: string;
  role: string;
  sub: string;
  description: string;
  pathwayLabel: string;
  pathwayHref: string;
  image: string;
  imageAlt: string;
}

export interface UnsungPioneer {
  num: string;
  title: string;
  category: string;
  description: string;
  iconKey: "flask" | "palette" | "shield" | "building" | "sprout" | "accessibility";
  colorStart: string;
  colorEnd: string;
}

export interface SchoolFrontier {
  code: string;
  title: string;
  description: string;
}

export interface ProposedCommitment {
  num: string;
  title: string;
  desc: string;
  detail: string;
  color: string;
  bgClass: string;
}

export interface IndiaPillar {
  code: string;
  metric: string;
  metricLabel: string;
  title: string;
  desc: string;
  tag: string;
  image: string;
  imageAlt: string;
}

export const INTEREST_FORM_URL = "https://forms.gle/ZwP39AtSmDmFJE319";

export const SUMMIT_AT_A_GLANCE: SummitAtAGlanceFact[] = [
  {
    value: "25–27 Feb 2027",
    label: "Three-Day Global Convening",
    detail: "Preceded by the Pre-Summit Welcome Gala Dinner on Wednesday, 24 February 2027.",
  },
  {
    value: "10 Domains",
    label: "Inclusive Entrepreneurship",
    detail: "Spanning deep tech, corporate ventures, social enterprise, veterans, rural builders, and climate.",
  },
  {
    value: "Fifth Edition",
    label: "Bennett University, Delhi NCR",
    detail: "Hosted at the Bennett University Campus in Greater Noida, Uttar Pradesh.",
  },
  {
    value: "India's First",
    label: "School of Inclusive Entrepreneurship",
    detail: "Convened by the Centre for Innovation & Entrepreneurship (CIE) and The Times Group.",
  },
];

export const MANIFESTO_CONTENT = {
  headline: "Entrepreneurship Is Too Important to Be Left to Startups Alone.",
  subheadline: "Three Days. One Global Conversation. Infinite Possibilities.",
  openingParagraph:
    "Presented by Bennett University, The Times Group, and hosted by India's First School of Inclusive Entrepreneurship. Bennovate 5.0 is an international assembly establishing actionable commitments for an equitable global enterprise landscape.",
  italicStatement:
    "For too long, entrepreneurship has been narrowly defined by founders, venture capital, pitch decks, valuations, and unicorns.",
  thesisBody:
    "This orthodox focus has erected an artificial exclusivity around venture creation—excluding the profound contributions of creators who do not fit the conventional tech-accelerator archetype. Bennovate broadens the definition: entrepreneurial thinking emerges wherever humans transform insight into value.",
  laboratoryStatement:
    "Bennovate 5.0 is positioned not as another ceremonial conference, but as a living global laboratory. It convenes academic provosts, corporate innovation chiefs, sovereign policymakers, venture partners, and grassroots pioneers to redefine who participates in value creation.",
  centralThesisHeadline: "The Next Frontier of Entrepreneurship is INCLUSION.",
  centralThesisBody:
    "Entrepreneurship is not merely a career trajectory or an equity event. It is a universal human capability: the innate capacity to perceive unaddressed opportunity, mobilize resources, design value, and elevate human dignity across every community.",
  mantra: "One world. Many entrepreneurships.",
  creedParts: ["Every Human", "Every Discipline", "Every Possibility"],
};

export const DELEGATION_PROFILES: DelegationProfile[] = [
  {
    id: "university-leaders",
    role: "University Leaders & Chancellors",
    sub: "Presidents, Vice-Chancellors, Deans & Academic Directors",
    description:
      "Shape the NEP 2020 Deans' Playbook, join the Global University Leaders Assembly, and establish cross-campus venture infrastructure through The Global Campus Pact.",
    pathwayLabel: "Explore Academic & Leadership Tracks",
    pathwayHref: "/events/Bennovate/programme?theme=Global+University+Partnerships",
    image: "/assets/Bennovate/summit-archives/bennovate-main-stage-auditorium.jpeg",
    imageAlt: "University leaders and dignitaries on stage at Bennovate main auditorium",
  },
  {
    id: "corporate-pioneers",
    role: "Corporate Innovation Pioneers",
    sub: "CTOs, CXOs, Intrapreneurship Leads, CSR & Foundation Leaders",
    description:
      "Connect directly with startup builders through Venture Clienting dialogues, Global Capability Centre innovation pilots, and CSR 2.0 roundtables.",
    pathwayLabel: "View Corporate & Partner Tracks",
    pathwayHref: "/events/Bennovate/partners",
    image: "/assets/Core Beliefs/DSC05727.JPG",
    imageAlt: "Corporate executive and startup founder exchanging cards at Bennett University",
  },
  {
    id: "policymakers",
    role: "Policymakers & Public Architects",
    sub: "Ministries, Regulators & Think Tanks",
    description:
      "Engage with State Startup Missions, diplomatic country desks, and regulatory working roundtables designing founder-first procurement and public infrastructure.",
    pathwayLabel: "View Policy & Country Desks",
    pathwayHref: "/events/Bennovate/programme?theme=Policy+%26+Government",
    image: "/assets/Bennovate/summit-archives/bennovate-times-group-inaugural.jpeg",
    imageAlt: "Policy and institutional leadership fireside conversation on stage",
  },
  {
    id: "deep-tech",
    role: "Deep Tech & Space Innovators",
    sub: "Semiconductor, Space, AI & Bio Pioneers",
    description:
      "Present frontier technologies in the Startup Expo, connect with patient capital partners, and navigate lab-to-market IP monetization workshops.",
    pathwayLabel: "Apply for Startup Expo Stall",
    pathwayHref: "/events/Bennovate/attend#expo",
    image: "/assets/Programs/SpaceTech/1786603391393.jpg",
    imageAlt: "SpaceTech and Deep Tech summit convening at Bennett University",
  },
  {
    id: "investors",
    role: "Global Seed & VC Partners",
    sub: "Impact Capitalists & Angel Networks",
    description:
      "Participate in the Reverse Pitch main-stage showcase, closed-door Investor Roundtables, and judge the Pitch Made in Heaven Global Pitch Final.",
    pathwayLabel: "Review Delegate & VIP Passes",
    pathwayHref: "/events/Bennovate/attend",
    image: "/assets/Bennovate/summit-archives/bennovate-founders-meet-funders.jpeg",
    imageAlt: "Venture investors and startup founders panel on the Bennovate stage",
  },
  {
    id: "grassroots",
    role: "Grassroots & Rural Changemakers",
    sub: "Community Innovators & Social Leaders",
    description:
      "Bring non-urban, indigenous, and craft-led enterprises into rotating Expo stalls, export buyer clinics, and Grassroots to Global plenary dialogues.",
    pathwayLabel: "Explore Grassroots & Expo Access",
    pathwayHref: "/events/Bennovate/attend#expo",
    image: "/assets/Core Beliefs/UPITS 2.jpg",
    imageAlt: "Startup founders demonstrating sustainable regional enterprise products",
  },
  {
    id: "ecosystem-mentors",
    role: "Ecosystem Builders & Mentors",
    sub: "Incubator Heads & Venture Catalysts",
    description:
      "Align public and institutional incubation pipelines through Incubators Without Borders, One Pipeline roundtables, and Expo mentorship desks.",
    pathwayLabel: "Explore Full Summit Programme",
    pathwayHref: "/events/Bennovate/programme",
    image: "/assets/Bennovate/summit-archives/bennovate-dignitaries-felicitation.jpeg",
    imageAlt: "Mentors and dignitaries engaging with hardware prototype builders at Bennett University",
  },
];

export const UNSUNG_PIONEERS: UnsungPioneer[] = [
  {
    num: "01",
    title: "The Scientist",
    category: "Translational science & clean energy",
    description:
      "Turning laboratory breakthrough and rigorous scientific inquiry into market solutions that eradicate diseases, optimize food systems, and power sovereign renewable grids.",
    iconKey: "flask",
    colorStart: "#3B4657",
    colorEnd: "#252E3C",
  },
  {
    num: "02",
    title: "The Artist",
    category: "Creative economy & culture",
    description:
      "Transforming indigenous cultural heritage, literature, audiovisual media, and industrial design into sustainable commercial enterprises and global creative IP.",
    iconKey: "palette",
    colorStart: "#0B93C4",
    colorEnd: "#076B8F",
  },
  {
    num: "03",
    title: "The Veteran",
    category: "Sovereign discipline to civilian tech",
    description:
      "Translating military command, crisis management, tactical discipline, and critical supply resilience into mission-ready civilian enterprise and defense tech.",
    iconKey: "shield",
    colorStart: "#B2243A",
    colorEnd: "#851526",
  },
  {
    num: "04",
    title: "The Corporate Intrapreneur",
    category: "Internal institutional reinvention",
    description:
      "Reinventing legacy organizations from within, steering internal venture spin-offs, and deploying agile startup execution inside complex corporate machinery.",
    iconKey: "building",
    colorStart: "#3B4657",
    colorEnd: "#252E3C",
  },
  {
    num: "05",
    title: "The Rural Innovator",
    category: "Grassroots & regional ingenuity",
    description:
      "Solving acute regional agricultural, hydrological, and rural manufacturing challenges that metro-centric accelerators and Silicon Valley models overlook.",
    iconKey: "sprout",
    colorStart: "#0B93C4",
    colorEnd: "#076B8F",
  },
  {
    num: "06",
    title: "The Specially Abled Founder",
    category: "Assistive ingenuity & universal access",
    description:
      "Challenging the very definition of human possibility by engineering assistive technology, universal access architectures, and inclusive commercial systems.",
    iconKey: "accessibility",
    colorStart: "#B2243A",
    colorEnd: "#851526",
  },
];

export const SCHOOL_FRONTIERS: SchoolFrontier[] = [
  {
    code: "Frontier 01",
    title: "Who Participates",
    description:
      "Removing structural and demographic barriers so that founders from every social, economic, and regional strata gain capital, networks, and agency.",
  },
  {
    code: "Frontier 02",
    title: "How It Is Taught",
    description:
      "Moving beyond business-school silos to embed entrepreneurial models into engineering laboratories, fine arts studios, legal clinics, and biotechnology centres.",
  },
  {
    code: "Frontier 03",
    title: "Where Value Is Created",
    description:
      "Redirecting entrepreneurial problem-solving toward underserved grassroots, agricultural, civic, and regional geographies beyond Tier-1 metropolises.",
  },
];

export const SCHOOL_MANDATE =
  "Bennovate serves as the School's global convening platform—uniting international academic peers, enterprise leaders, and public stewards into actionable partnerships.";

export const PROPOSED_COMMITMENTS: ProposedCommitment[] = [
  {
    num: "01",
    title: "Global University Alliance",
    desc: "A year-round international institutional consortium co-developing pedagogy, faculty fellowships, and joint venture infrastructure.",
    detail:
      "Finalized across the Global University Leaders Assembly and The Global Campus Pact sessions on Day 3.",
    color: "#A61C31",
    bgClass: "bg-[#A61C31]",
  },
  {
    num: "02",
    title: "Cross-Border Venture Partnerships",
    desc: "Direct pathways that connect campus-born startups with foreign mentors, pilot enterprise customers, and cross-border expansion capital.",
    detail:
      "Supported through Embassy Row desks, Leaders' Connect 1:1 sessions, and bilateral country dialogues.",
    color: "#17386E",
    bgClass: "bg-[#17386E]",
  },
  {
    num: "03",
    title: "Inclusive Pedagogy Exchange",
    desc: "An open repository of multidisciplinary curricula, case studies, and experiential frameworks shared across global partner faculties.",
    detail:
      "Informed by NEP 2020 Deans' roundtables and global partner faculty working groups.",
    color: "#0B93C4",
    bgClass: "bg-[#0B93C4]",
  },
  {
    num: "04",
    title: "The Bennovate Declaration",
    desc: "A ratified multilateral policy manifesto guiding how universities and governments measure, fund, and foster inclusive entrepreneurship.",
    detail:
      "Proposed for institutional ratification at the Bennovate Closing Ceremony on Saturday, 27 February 2027.",
    color: "#2A3444",
    bgClass: "bg-[#2A3444]",
  },
];

export const INDIA_PILLARS: IndiaPillar[] = [
  {
    code: "Deep-Tech Silicon",
    metric: "250+",
    metricLabel: "Semiconductor Chips Designed",
    title: "Sovereign Silicon & Semicon 2.0",
    desc: "Under landmark initiatives including the India Semiconductor Mission and Semicon 2.0, students and faculty from Tier-II and Tier-III cities have designed and verified over 250 functional semiconductor chips.",
    tag: "India Semiconductor Mission",
    image: "/assets/Bennovate/summit-archives/bennovate-dignitaries-felicitation.jpeg",
    imageAlt: "Engineering founders demonstrating sovereign hardware innovation at Bennett University",
  },
  {
    code: "Frontier Aerospace",
    metric: "Lab to Orbit",
    metricLabel: "Commercial Space Infrastructure",
    title: "Sovereign Space-Tech Ecosystem",
    desc: "Indian private space-tech enterprises are designing, testing, and launching their own orbital launch vehicles and satellite constellations, creating an indigenous deep-tech industry from the ground up.",
    tag: "Orbital Vehicles & Constellations",
    image: "/assets/Programs/SpaceTech/1786603391393.jpg",
    imageAlt: "Bennett University CIE SpaceTech convening uniting aerospace pioneers and institutional leaders",
  },
  {
    code: "Population Scale",
    metric: "Grassroots",
    metricLabel: "Rural Enterprise & Scale",
    title: "Localized Innovation for Billions",
    desc: "Rural innovators and community founders are engineering localized solutions across soil monitoring, water purification, and circular logistics that solve systemic problems at population scale.",
    tag: "Tier-II to Village Corridors",
    image: "/assets/Core Beliefs/UPITS 2.jpg",
    imageAlt: "Regional and grassroots entrepreneurs showcasing sustainable products at UPITS",
  },
];

export const CULTURAL_EXTENSION = {
  date: "Sunday, 28 February 2027",
  location: "Agra & Historic Delhi NCR",
  title: "The Taj Mahal & Historic Delhi Cultural Extension",
  description:
    "Registered delegates and guests may stay on the day after the summit for a guided itinerary across historic Delhi NCR and an early-morning visit to the Taj Mahal in Agra.",
  image: "/assets/Bennovate/passes/taj-mahal-sunrise.jpg",
  imageAlt: "Taj Mahal at sunrise reflected in the central garden water channel in Agra",
};
