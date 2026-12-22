export interface SummitFaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const SUMMIT_FAQS: SummitFaqItem[] = [
  {
    id: "faq-dates-venue",
    question: "When and where does Bennovate 5.0 take place?",
    answer:
      "The three-day summit takes place from Thursday, 25 February to Saturday, 27 February 2027 at Bennett University (Plot Nos 8-11, TechZone II, Greater Noida, Delhi NCR, India). It is preceded by the Pre-Summit Welcome Gala Dinner on Wednesday, 24 February 2027, and followed by an optional cultural excursion on Sunday, 28 February 2027.",
    linkLabel: "Plan Your Visit",
    linkHref: "/events/Bennovate/attend#plan-your-visit",
  },
  {
    id: "faq-early-bird",
    question: "What is the difference between Early Bird and Regular Delegate passes?",
    answer:
      "Both passes provide the exact same three-day summit experience: access to all keynotes, thematic breakouts, the Expo, Startup Exhibition, Student Showcase, Business Bazaar, the Pre-Summit Welcome Gala Dinner invitation, lunch, refreshments, and the official delegate kit. Registering on or before 5 January 2027 locks in the Early Bird rate (₹3,499 INR / $150 USD) before Regular rates (₹4,999 INR / $200 USD) take effect on 6 January 2027.",
    linkLabel: "Compare All Passes",
    linkHref: "/events/Bennovate/attend",
  },
  {
    id: "faq-student-vs-delegate",
    question: "Does the Student Pass include Main Stage Delegate Summit sessions?",
    answer:
      "No. The Student Pass (₹299 INR National / $50 USD International) is dedicated to the Expo, Startup Exhibition, and Student Programme arena—including SparkUp, Campus to Company, Future Founder Build Sprint, Pitch to Bridge, Talent Bazaar, and Night Bazaar. Students seeking Main Stage keynotes and Delegate Breakouts should register under the Summit Delegate category.",
    linkLabel: "View Student & Expo Track",
    linkHref: "/events/Bennovate/programme?agenda=expo",
  },
  {
    id: "faq-startup-expo",
    question: "What is the Startup Expo fee and what does it cover?",
    answer:
      "Startup Registration Fee is ₹0 (a participation fee of ₹1,499 is payable only upon selection). Selected exhibitors receive exhibition stall space across all three summit days (25–27 February 2027), meals with evening snacks for two team members on all three days, and full participation across Business Bazaar, Talent Bazaar, and Expo Mentorship desks. Optional shared campus accommodation is available separately at ₹1,000 per person per day.",
    linkLabel: "Explore Startup Expo Details",
    linkHref: "/events/Bennovate/attend#expo",
  },
  {
    id: "faq-international",
    question: "How can international delegations, universities, or groups coordinate attendance?",
    answer:
      "International delegates, university delegations, corporate groups, and diplomatic missions seeking group registrations, VIP Taj Mahal excursion details, or official Secretariat coordination may submit an Expression of Interest or contact CIE Director Prof. Sidharth Shankar Tripathy directly.",
    linkLabel: "Contact the Secretariat",
    linkHref: "/events/Bennovate/leadership",
  },
];
