export interface SecretariatContact {
  name: string;
  title: string;
  titles: string[];
  institution: string;
  photo: string;
  quote: string;
  emails: string[];
  phone: string;
  address: string;
  accreditation: string;
}

export interface GovernanceLeader {
  name: string;
  role: string;
  roles?: string[];
  image: string;
  email: string;
  tagline: string;
  bio: string[];
}

export const SECRETARIAT_CONTACT: SecretariatContact = {
  name: "Prof. Sidharth Shankar Tripathy",
  title: "Director – Centre for Innovation & Entrepreneurship (CIE)",
  titles: [
    "Director – Centre for Innovation & Entrepreneurship (CIE)",
    "CEO – Bennett Hatchery Foundation",
    "Professor of Practice, School of Liberal Arts (SOLA)",
  ],
  institution: "School of Inclusive Entrepreneurship, Bennett University (The Times Group)",
  photo: "/assets/Leadership/sidharth-tripathy.png",
  quote:
    "Your organisation should not merely be represented at Bennovate. You should help shape the new global narrative of inclusive entrepreneurship and innovation.",
  emails: ["Sidharth@post.harvard.edu", "Sidharth.tripathy@bennett.edu.in"],
  phone: "+91 9313361681",
  address: "Bennett University, Plot Nos 8-11, TechZone II, Greater Noida, UP 201310",
  accreditation: "The Times Group — NAAC Grade 'A+' Accredited",
};

export const UNIVERSITY_LEADERSHIP: GovernanceLeader[] = [
  {
    name: "Mr. Vineet Jain",
    role: "Chancellor, Bennett University & MD, The Times Group",
    image: "/assets/Leadership/vineet-jain.png",
    email: "Chancellor@bennett.edu.in",
    tagline: "Visionary Media Conglomerate Leader & Editorial Strategist",
    bio: [
      "Mr. Vineet Jain is the Managing Director of India's largest media group, Bennett, Coleman & Co. Ltd, also known as the Times Group.",
      "Under his institutional patronage, Bennett University combines global research rigour, Times Group media reach, and venture incubation across Greater Noida.",
    ],
  },
  {
    name: "Ms. Revati Jain",
    role: "Pro-Chancellor, Bennett University",
    image: "/assets/Leadership/revati-jain.png",
    email: "pro-chancellor@bennett.edu.in",
    tagline: "Higher Education Director & Philanthropic Leader",
    bio: [
      "Ms. Revati Jain serves as Director of the Bennett Institute of Higher Education (BIHE) and Executive Director on the Board of Bennett, Coleman & Co. Limited (BCCL).",
      "She guides institutional governance, women's empowerment initiatives, and international higher-education collaborations across Bennett University.",
    ],
  },
  {
    name: "Dr. Raj Singh",
    role: "Vice-Chancellor, Bennett University",
    image: "/assets/Leadership/raj-singh.png",
    email: "raj.singh@bennett.edu.in",
    tagline: "Academic Administrator, Policy Strategist & IAF Veteran",
    bio: [
      "Dr. Raj Singh served over a decade in the Indian Air Force before leading universities across India with a PhD in Strategic Finance and NEP 2020 academic reform.",
      "He presides alongside the Chancellor and CIE leadership during the Bennovate 5.0 Inaugural Ceremony.",
    ],
  },
  {
    name: "Mr. Senthil Kumar",
    role: "Chief Operating Officer, Bennett University",
    image: "/assets/Leadership/senthil-kumar.png",
    email: "senthil.kumar@bennett.edu.in",
    tagline: "Institutional Growth Specialist & Global Operations Leader",
    bio: [
      "Mr. Senthil Kumar brings over 24 years of experience building international university alliances and institutional operations.",
      "He delivers the Day 1 Closing Remarks at Bennovate 5.0 on Thursday, 25 February 2027.",
    ],
  },
  {
    name: "Prof. Sidharth Shankar Tripathy",
    role: "Director – CIE, CEO – Bennett Hatchery Foundation & Professor of Practice, SOLA",
    roles: [
      "Director – Centre for Innovation & Entrepreneurship (CIE)",
      "CEO – Bennett Hatchery Foundation",
      "Professor of Practice, School of Liberal Arts (SOLA)",
    ],
    image: "/assets/Leadership/sidharth-tripathy.png",
    email: "sidharth.tripathy@bennett.edu.in",
    tagline: "Serial Entrepreneur, Harvard Alumnus & Venture Ecosystem Architect",
    bio: [
      "Over three decades across institution building, serial entrepreneurship (five ventures across 70+ countries), and higher education leadership.",
      "Master of Liberal Arts from Harvard University, PGDM from SPJIMR Mumbai, and Summit Convenor of Bennovate 5.0.",
    ],
  },
];

export const SPEAKER_LINEUP_STATUS = {
  headline: "Global Speakers & Patrons' Circle Announcements",
  statusNote:
    "Speaker invitations and the Bennovate Patrons' Circle roster for February 2027 are currently under formal confirmation.",
  description:
    "Bennovate 5.0 brings together keynote voices, sovereign policy leads, venture investors, country trade counsellors, and university presidents across six plenary keynotes, Leaders' Assemblies, and closed-door boardrooms.",
  previousHighlights:
    "Previous editions on campus featured founders and ecosystem leaders including Nakul Kumar (Co-Founder & CMO, Cashify), Vaibhav Jain (Google for Startups), Piyush Arora (Turbostar), and global academic partners.",
};
