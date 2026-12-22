export type CurrencyFocus = "both" | "inr" | "usd";

export const REGISTRATION_FORM_URL = "https://forms.gle/ZwP39AtSmDmFJE319";

export const SUMMIT_DELEGATE_ENTITLEMENTS = [
  "Access to the three-day Delegate Summit across all keynote addresses",
  "Thematic breakout sessions and expert-led panel discussions",
  "Full visitor access to the Expo, Startup Exhibition, Student Showcase, and Business Bazaar",
  "Pre-Summit Welcome Gala Dinner invitation",
  "Lunch, refreshments, and official delegate kit",
];

export const VIP_ENTITLEMENTS = [
  "All privileges extended to Regular Delegates",
  "Exclusive access to the VIP Lounge",
  "Reserved seating at keynote sessions",
  "Priority reservations for breakout sessions",
  "Facilitated engagements with distinguished speakers, industry leaders, and institutional representatives",
  "Premium delegate kit personalized with your name",
];

export const TAJ_HERITAGE_ENTITLEMENTS = [
  "All VIP Delegate privileges across the three-day summit",
  "Professionally guided cultural and heritage visit to the Taj Mahal in Agra",
  "Round-trip transportation and heritage site entry included",
  "Lunch and refreshments throughout the excursion",
];

export const STUDENT_ENTITLEMENTS = [
  "Access to startup exhibitions and innovation showcases",
  "Participation in designated student competitions",
  "Exposure to national and international startup ecosystems",
  "Industry interaction and entrepreneurial networking",
  "Opportunities to showcase ideas, skills and prototypes",
  "Awards and recognition for competition winners",
  "Certificate of participation, subject to the applicable participation criteria",
];

export const STARTUP_EXPO_ENTITLEMENTS = [
  "Startup exhibition stall space at the Bennovate 5.0 Expo across all three days (25–27 February 2027)",
  "Meals with evening snacks included for 2 team members on all three days",
  "Optional accommodation at ₹1,000 per person per day on a sharing basis (payable in addition to registration fee)",
  "Full exhibitor participation across Business Bazaar, Talent Bazaar, and Expo Mentorship desks",
];

export interface PassComparisonRow {
  privilege: string;
  student: string;
  delegate: string;
  vip: string;
  vipTaj: string;
  exhibitor: string;
}

export const PASS_COMPARISON_ROWS: PassComparisonRow[] = [
  {
    privilege: "Three-Day Delegate Summit Keynotes & Breakouts",
    student: "Not included",
    delegate: "Included",
    vip: "Reserved & priority",
    vipTaj: "Reserved & priority",
    exhibitor: "Expo hall access",
  },
  {
    privilege: "Expo, Startup Exhibition, Business & Talent Bazaar",
    student: "Visitor & competitions",
    delegate: "Full visitor access",
    vip: "Full visitor access",
    vipTaj: "Full visitor access",
    exhibitor: "Dedicated exhibition stall",
  },
  {
    privilege: "Pre-Summit Welcome Gala Dinner (24 Feb)",
    student: "Not included",
    delegate: "Invited",
    vip: "Invited",
    vipTaj: "Invited",
    exhibitor: "Not specified",
  },
  {
    privilege: "VIP Lounge & Facilitated Speaker Engagements",
    student: "Not included",
    delegate: "Not included",
    vip: "Included",
    vipTaj: "Included",
    exhibitor: "Mentorship desks",
  },
  {
    privilege: "Meals & Official Summit Kit",
    student: "Participation certificate",
    delegate: "Lunch, refreshments & kit",
    vip: "Meals & personalized kit",
    vipTaj: "Meals & personalized kit",
    exhibitor: "Meals & snacks for 2 founders",
  },
  {
    privilege: "Sunday Guided Taj Mahal Cultural Excursion (28 Feb)",
    student: "Not included",
    delegate: "Not included",
    vip: "Not included",
    vipTaj: "Transport, entry & meals",
    exhibitor: "Optional stay ₹1,000/day",
  },
];
