import {
  Zap,
  Droplets,
  DoorOpen,
  Flame,
  Camera,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  items: string[];
  gradient: string;
};

export const services: Service[] = [
  {
    slug: "electrical",
    name: "Electrical",
    icon: Zap,
    tagline: "Wiring, repairs and power backup handled safely.",
    items: [
      "House wiring",
      "Fan installation",
      "Switch repair",
      "MCB replacement",
      "Lighting",
      "Power backup",
      "Emergency electrical",
    ],
    gradient: "from-brand-blue to-brand-blueDeep",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    icon: Droplets,
    tagline: "Leaks, fittings and pipelines fixed the first time.",
    items: [
      "Tap repair",
      "Leakage",
      "Bathroom fittings",
      "Motor installation",
      "Pipeline work",
      "Drainage",
      "Water tank connection",
    ],
    gradient: "from-brand-emerald to-brand-emeraldDeep",
  },
  {
    slug: "pvc-work",
    name: "PVC Work",
    icon: DoorOpen,
    tagline: "Doors, panels and ceilings fitted with precision.",
    items: [
      "PVC doors",
      "Bathroom doors",
      "PVC ceiling",
      "Wall panels",
      "Partitions",
      "Installation",
      "Replacement",
    ],
    gradient: "from-brand-blueLight to-brand-blue",
  },
  {
    slug: "welding-fabrication",
    name: "Welding & Fabrication",
    icon: Flame,
    tagline: "Gates, grills and steel structures, built to last.",
    items: [
      "Gate fabrication",
      "Window grills",
      "Railings",
      "Stair fabrication",
      "Metal sheds",
      "Steel structures",
      "Repair work",
    ],
    gradient: "from-brand-emeraldDeep to-brand-blueDeep",
  },
  {
    slug: "photography",
    name: "Photography",
    icon: Camera,
    tagline: "Moments captured for every occasion that matters.",
    items: [
      "Wedding",
      "Birthday",
      "Corporate",
      "Baby shoot",
      "House warming",
      "Events",
      "Drone photography",
    ],
    gradient: "from-brand-blueDeep to-brand-emerald",
  },
];

export const examplePrompts = [
  "My kitchen tap is leaking.",
  "I need a PVC bathroom door.",
  "My switch board is not working.",
  "I need welding for my gate.",
  "I need a wedding photographer.",
];

export const professionals = [
  {
    name: "Murugan S.",
    role: "Senior Electrician",
    experience: "9 yrs experience",
    jobs: "612 jobs completed",
    initials: "MS",
    color: "bg-brand-blue",
  },
  {
    name: "Karthik R.",
    role: "Plumbing Specialist",
    experience: "7 yrs experience",
    jobs: "548 jobs completed",
    initials: "KR",
    color: "bg-brand-emerald",
  },
  {
    name: "Lakshmi P.",
    role: "PVC Installation Expert",
    experience: "6 yrs experience",
    jobs: "401 jobs completed",
    initials: "LP",
    color: "bg-brand-blueDeep",
  },
  {
    name: "Saravanan K.",
    role: "Welder & Fabricator",
    experience: "11 yrs experience",
    jobs: "780 jobs completed",
    initials: "SK",
    color: "bg-brand-emeraldDeep",
  },
  {
    name: "Divya M.",
    role: "Event Photographer",
    experience: "8 yrs experience",
    jobs: "326 events shot",
    initials: "DM",
    color: "bg-brand-blue",
  },
  {
    name: "Vignesh T.",
    role: "Electrical & Backup Tech",
    experience: "5 yrs experience",
    jobs: "290 jobs completed",
    initials: "VT",
    color: "bg-brand-emerald",
  },
];

export const reviews = [
  {
    name: "Anitha Raman",
    location: "Anna Nagar, Chennai",
    rating: 5,
    text: "Called about a leaking tap at 8pm and a plumber was at our door in under an hour. Clean work, fair price, no surprises.",
  },
  {
    name: "Joseph Vincent",
    location: "T. Nagar, Chennai",
    rating: 5,
    text: "We run a small hotel and needed urgent wiring fixed before a guest check-in. FixRight sent a verified electrician who sorted it fast.",
  },
  {
    name: "Meena Subramaniam",
    location: "Kumbakonam",
    rating: 5,
    text: "Booked a PVC bathroom door replacement. The team measured, fitted and cleaned up in one visit. Exactly as described, no back and forth.",
  },
  {
    name: "Arul Selvan",
    location: "Velachery, Chennai",
    rating: 4,
    text: "Got our gate fabricated by their welder. Sturdy work and they explained the design before starting. Would book again.",
  },
  {
    name: "Priya Narayanan",
    location: "Kumbakonam",
    rating: 5,
    text: "Hired a photographer for our house warming through the app — described what we needed in one line and got matched within minutes.",
  },
];

export const faqs = [
  {
    q: "How fast can someone arrive?",
    a: "For most homes in Chennai and Kumbakonam, a verified professional is assigned within 30–60 minutes, and emergency electrical or plumbing issues are prioritised first.",
  },
  {
    q: "How are professionals verified?",
    a: "Every professional completes ID verification, a background check and a skills assessment before joining FixRight, and is directly assigned and managed by our company.",
  },
  {
    q: "Do you provide emergency service?",
    a: "Yes. Electrical faults, burst pipes and urgent lockouts are handled as priority requests, available every day including nights.",
  },
  {
    q: "Do you offer warranty?",
    a: "All completed jobs include a service warranty period, so if the same issue returns within the warranty window we fix it at no extra cost.",
  },
  {
    q: "How do I pay?",
    a: "You can pay by cash, UPI or card directly after the job is completed and you've confirmed the work meets your expectations.",
  },
];
