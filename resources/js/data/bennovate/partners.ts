export interface SummitPartner {
  name: string;
  logo: string;
  role: string;
  href?: string;
}

export interface PartnerGroup {
  category: string;
  note: string;
  items: SummitPartner[];
}

export const BENNOVATE_PARTNER_GROUPS: PartnerGroup[] = [
  {
    category: "Presenting Institution & Founding Host",
    note: "University patronage, summit secretariat, and host incubation centre",
    items: [
      {
        name: "Bennett University (The Times Group)",
        logo: "/assets/Official Logos/New BU logo png.png",
        role: "Host University",
        href: "https://www.bennett.edu.in",
      },
      {
        name: "Bennett Hatchery Foundation (CIE)",
        logo: "/assets/Official Logos/Bennett_Hatchery logo.png",
        role: "Centre for Innovation & Entrepreneurship",
        href: "/",
      },
      {
        name: "Entrepreneurship Cell, Bennett University",
        logo: "/assets/Official Logos/ecell-logo-official-orig.png",
        role: "Presented By",
        href: "https://www.bennett.edu.in/innovation-centre/spark-cell/",
      },
    ],
  },
  {
    category: "Global Academic & Consortium Partners",
    note: "International entrepreneurship education networks featured at Bennovate 5.0",
    items: [
      {
        name: "Babson Collaborative Circle of Influence",
        logo: "/assets/Official Logos/Babson_Collaborative_Circle_of_Influence.png",
        role: "Global Partner",
        href: "https://www.babson.edu/professional/entrepreneurship-education/university-opportunities/the-babson-collaborative/",
      },
      {
        name: "GCEC — Global Consortium of Entrepreneurship Centers",
        logo: "/assets/Official Logos/GCEC_Logo.png",
        role: "Leadership Circle Partner",
        href: "https://globalentrepreneurshipconsortium.org/page/LeadershipCircle",
      },
    ],
  },
  {
    category: "Government & National Incubator Backing",
    note: "Verified CIE institutional recognitions and public startup ecosystem networks",
    items: [
      {
        name: "StartinUP — Government of Uttar Pradesh",
        logo: "/assets/Our Partners/StartinUP-Logo.jpg",
        role: "State Startup Mission",
        href: "https://startinup.up.gov.in",
      },
      {
        name: "Startup India (DPIIT)",
        logo: "/assets/Our Partners/Startup-India.jpg",
        role: "National Recognition",
        href: "https://www.startupindia.gov.in",
      },
      {
        name: "Institution's Innovation Council (MoE)",
        logo: "/assets/Our Partners/IIC logo.png",
        role: "Ministry of Education Cell",
        href: "https://mic.gov.in",
      },
      {
        name: "MSME — Government of India",
        logo: "/assets/Our Partners/MSME_LOGO.png",
        role: "Incubation Support",
        href: "https://msme.gov.in",
      },
      {
        name: "ISBA — Business Incubators Association",
        logo: "/assets/Our Partners/ISBA.jpg",
        role: "Incubator Network",
        href: "https://isba.in",
      },
      {
        name: "WASME — World SME Alliance",
        logo: "/assets/Our Partners/wasme.jpg",
        role: "Global SME Network",
        href: "https://wasmeinfo.org",
      },
    ],
  },
  {
    category: "CIE Ecosystem, Venture & Technology Collaborators",
    note: "Ongoing Bennett University CIE ecosystem collaborators (summit-specific 2027 sponsorship tiers announced separately)",
    items: [
      {
        name: "NASSCOM",
        logo: "/assets/Our Partners/nasscom.jpg",
        role: "Industry Ecosystem",
        href: "https://nasscom.in",
      },
      {
        name: "Fluid Ventures",
        logo: "/assets/Our Partners/Fluid-Venture.jpg",
        role: "Venture Capital Network",
        href: "https://fluidventures.in",
      },
      {
        name: "Soonicorn Ventures",
        logo: "/assets/Our Partners/Soonicorn-ventures.jpg",
        role: "Angel Syndicate",
        href: "https://soonicorn.vc",
      },
      {
        name: "Amazon Web Services",
        logo: "/assets/Our Partners/Amazon-AWS.jpg",
        role: "Cloud Infrastructure Partner",
        href: "https://aws.amazon.com",
      },
      {
        name: "MathWorks",
        logo: "/assets/Our Partners/Mathworks.png",
        role: "Deep-Tech Engineering Partner",
        href: "https://mathworks.com",
      },
      {
        name: "Satyaki Legal",
        logo: "/assets/Our Partners/Satyaki-Legal.jpg",
        role: "IP & Legal Advisory",
        href: "https://satyakilegal.com",
      },
    ],
  },
];
