export interface SummitDomain {
  id: string;
  slug: string;
  num: string;
  title: string;
  tagline: string;
  desc: string;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  programmeThemes: string[];
  participationRoute: string;
}

export const BENNOVATE_DOMAINS: SummitDomain[] = [
  {
    id: "deep-tech-space",
    slug: "deep-tech-and-space-tech",
    num: "01",
    title: "Deep Tech & Space Tech",
    tagline: "Technopreneurship for Earth & Beyond",
    desc: "From advanced semiconductor architectures to indigenous rocket launch platforms. Translating foundational science, computational physics, and deep engineering into sovereign commercial ventures that matter.",
    image: "/assets/Programs/SpaceTech/1786603391393.jpg",
    imageAlt: "Bennett University CIE SpaceTech summit stage presenting The Space Founder's Guide",
    imageCredit: "Bennett University CIE SpaceTech Launch Archive",
    programmeThemes: ["AI & Deep Tech", "Deep Tech & Funding", "Lab to Market"],
    participationRoute: "/events/Bennovate/attend#expo",
  },
  {
    id: "corporate-entrepreneurship",
    slug: "corporate-entrepreneurship",
    num: "02",
    title: "Corporate Entrepreneurship",
    tagline: "Innovation from Within Organizations",
    desc: "Empowering visionary intrapreneurs to reinvent corporate architectures, launch internal venture spin-offs, and unlock agile breakthroughs inside established enterprise environments.",
    image: "/assets/Core Beliefs/DSC05727.JPG",
    imageAlt: "Founders and enterprise leaders exchanging credentials at Bennett University summit exhibition",
    imageCredit: "Bennett University CIE Archive",
    programmeThemes: ["Corporate Innovation", "Corporate Connect", "Industry Connect"],
    participationRoute: "/events/Bennovate/partners",
  },
  {
    id: "social-entrepreneurship",
    slug: "social-entrepreneurship",
    num: "03",
    title: "Social Entrepreneurship",
    tagline: "Enterprise for Measurable Public Good",
    desc: "Mobilizing market principles and sustainable financial models to solve critical systemic challenges across public health, education, equitable distribution, and community empowerment.",
    image: "/assets/Bennovate/summit-archives/bennovate-founders-meet-funders.jpeg",
    imageAlt: "Panelists discussing sustainable venture scaling and social impact at Bennovate",
    imageCredit: "Bennovate 4.0 Official Archive",
    programmeThemes: ["Social Enterprise", "Social & Care Economy", "Impact Capital", "CSR"],
    participationRoute: "/events/Bennovate/attend#competitions",
  },
  {
    id: "specially-abled",
    slug: "specially-abled-entrepreneurship",
    num: "04",
    title: "Specially Abled Entrepreneurship",
    tagline: "Dismantling Barriers to Universal Enterprise",
    desc: "Challenging the conventional definitions of physical and institutional possibility through assistive robotics, accessible platforms, universal design, and disabled-led enterprise.",
    image: "/assets/Bennovate/summit-archives/bennovate-dignitaries-felicitation.jpeg",
    imageAlt: "Innovator demonstrating assistive hardware prototype to dignitaries at Bennett University campus",
    imageCredit: "Bennovate Official Archive",
    programmeThemes: ["Specially-Abled Founders"],
    participationRoute: "/events/Bennovate/programme?theme=Specially-Abled+Founders",
  },
  {
    id: "military-veteran",
    slug: "military-and-veteran-entrepreneurship",
    num: "05",
    title: "Military & Veteran Entrepreneurship",
    tagline: "Turning National Service into Innovation",
    desc: "Harnessing battlefield precision, mission-critical leadership, sovereign defense technology, and disciplined execution into scalable commercial enterprises.",
    image: "/assets/Bennovate/summit-archives/bennovate-main-stage-auditorium.jpeg",
    imageAlt: "Academic, defence, and institutional dignitaries launching Bennovate publications on the main stage",
    imageCredit: "Bennovate 4.0 Official Archive",
    programmeThemes: ["Veterans", "Defence & Dual-Use"],
    participationRoute: "/events/Bennovate/programme?theme=Veterans",
  },
  {
    id: "arts-culture",
    slug: "arts-and-culture-entrepreneurship",
    num: "06",
    title: "Arts & Culture Entrepreneurship",
    tagline: "Culture, Heritage, Creativity and Commerce",
    desc: "Building high-value cultural capital by bridging indigenous crafts, performing arts, design, digital media, and intellectual property with global markets.",
    image: "/assets/Impact/Immersion Program.jpg",
    imageAlt: "Creative and cross-cultural immersion participants collaborating in enterprise design",
    imageCredit: "Bennett University CIE Archive",
    programmeThemes: ["Arts & Culture", "Indian Arts & Music", "Student Arts"],
    participationRoute: "/events/Bennovate/attend#expo",
  },
  {
    id: "rural-grassroots",
    slug: "rural-and-grassroots-entrepreneurship",
    num: "07",
    title: "Rural & Grassroots Entrepreneurship",
    tagline: "Pioneering Innovation Beyond Urban Centers",
    desc: "Decentralizing value creation. Supporting non-urban innovators solving regional agrarian, resource management, and manufacturing bottlenecks at genuine population scale.",
    image: "/assets/Core Beliefs/UPITS 2.jpg",
    imageAlt: "Regional startup founders showcasing bio-composite enterprise innovations at UPITS",
    imageCredit: "Bennett Hatchery UPITS Archive",
    programmeThemes: ["Rural & Grassroots", "Tribal Entrepreneurship", "Agri & Water"],
    participationRoute: "/events/Bennovate/attend#expo",
  },
  {
    id: "women-underrepresented",
    slug: "women-and-underrepresented-founders",
    num: "08",
    title: "Women & Underrepresented Founders",
    tagline: "Democratizing Access, Power and Capital",
    desc: "Dismantling historic venture disparities by creating targeted capital channels, board-level sponsorship, and sustained institutional support for diverse innovators.",
    image: "/assets/Bennovate/summit-archives/bennovate-lamp-lighting-ceremony.jpeg",
    imageAlt: "Women founders and student leaders speaking during interactive discourse at Bennovate",
    imageCredit: "Bennovate 4.0 Official Archive",
    programmeThemes: ["Women Entrepreneurship", "Inclusive Entrepreneurship"],
    participationRoute: "/events/Bennovate/programme?theme=Women+Entrepreneurship",
  },
  {
    id: "youth-campus",
    slug: "youth-and-campus-entrepreneurship",
    num: "09",
    title: "Youth & Campus Entrepreneurship",
    tagline: "Entrepreneurial Learning Across Every Discipline",
    desc: "Transforming higher education from passive certification into active venture creation across engineering, liberal arts, biotechnology, and legal faculties.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_9937.JPG",
    imageAlt: "Student winners and faculty leaders on stage at Bennett University Spark Tank",
    imageCredit: "School of Inclusive Entrepreneurship Archive",
    programmeThemes: ["Entrepreneurship Education", "Global University Partnerships", "Campus & Industry"],
    participationRoute: "/events/Bennovate/attend#competitions",
  },
  {
    id: "climate-regenerative",
    slug: "climate-and-regenerative-enterprise",
    num: "10",
    title: "Climate & Regenerative Enterprise",
    tagline: "Engineering Systems for a Sustainable Century",
    desc: "Developing scalable technologies in grid decarbonization, soil carbon sequestration, industrial circularity, and biological restoration for generational resilience.",
    image: "/assets/news and events/Startup Showcase.JPG",
    imageAlt: "Circular economy and waste-recycling startup presenting sustainable materials at Bennovate Expo",
    imageCredit: "Bennett University CIE Exhibition Archive",
    programmeThemes: ["Climate & Sustainability", "Climate & Circular Economy"],
    participationRoute: "/events/Bennovate/programme?theme=Climate+%26+Sustainability",
  },
];

export function getDomainBySlug(slug: string): SummitDomain | undefined {
  return BENNOVATE_DOMAINS.find((d) => d.slug === slug);
}
