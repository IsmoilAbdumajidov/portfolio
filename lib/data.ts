export const profile = {
  name: "Ismoil Abdumajidov",
  firstName: "Ismoil",
  lastName: "Abdumajidov",
  role: "Software Engineer",
  location: "Namangan, Uzbekistan",
  email: "ismoilbek.dev@gmail.com",
  phone: "+998 77 715 77 50",
  phoneHref: "tel:+998777157750",
  cv: "/Ismoil_Abdumajidov_CV.pdf",
  summary:
    "Full-stack engineer with 2+ years of commercial experience building admin platforms, analytics dashboards and real-time products for clients across Europe, Russia and Uzbekistan.",
  socials: [
    { label: "GitHub", href: "https://github.com/IsmoilAbdumajidov" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdumajidov-ismoil/" },
    { label: "Telegram", href: "https://t.me/Abdumajidov_Ismoil" },
  ],
};

export const stats = [
  { value: "2+", label: "Years of commercial experience" },
  { value: "4", label: "Production products shipped" },
  { value: "3", label: "Markets — EU, RU, UZ" },
  { value: "3.83", label: "GPA, BS in Software Engineering" },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    role: "Full-Stack Developer",
    company: "DGSTAY & 2ROOMZ",
    place: "Europe · Russia",
    period: "Mar 2025 — Present",
    points: [
      "Main developer of the hotel guest-service admin panel for DGSTAY and 2ROOMZ.",
      "Migrated the admin panel from Vue.js to React, improving performance and maintainability.",
      "Built a per-hotel GA4 analytics dashboard and moved hotel sites from Yandex Metrica to GA4.",
      "Developed a hotel TV app for Android TV and Samsung Tizen, managed centrally from the admin panel.",
      "Built Laravel API endpoints, including the Google Analytics 4 Data API integration.",
    ],
    stack: ["React", "TypeScript", "Laravel", "GA4", "WebSocket"],
  },
  {
    role: "Frontend Engineer",
    company: "Namangan Engineering-Construction Institute",
    place: "Namangan, UZ",
    period: "Nov 2024 — Feb 2025",
    points: [
      "Developed internal web projects for the institute and integrated them with the HEMIS API.",
    ],
    stack: ["Vue.js", "REST API", "HEMIS"],
  },
  {
    role: "Frontend Engineer",
    company: "Realsoft",
    place: "Namangan, UZ",
    period: "Apr 2024 — Nov 2024",
    points: [
      "Developed and optimized Vue.js and React.js applications together with UX/UI designers.",
      "Optimized state management with Pinia and RTK Query, reducing redundant API calls.",
    ],
    stack: ["Vue.js", "React", "Pinia", "RTK Query"],
  },
];

export type Project = {
  title: string;
  kind: string;
  url?: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: string;
  visual: "dashboard" | "calendar" | "stream" | "queue";
};

export const projects: Project[] = [
  {
    title: "DGSTAY Admin Panel",
    kind: "Hotel guest-service platform",
    url: "https://admin-eu.dgstay.com",
    description:
      "The control centre for hotels across Europe: rooms, services, menus, web orders, staff and role-based permissions — with live analytics.",
    highlights: [
      "Filterable, paginated data tables & validated forms",
      "Per-hotel GA4 analytics charts",
      "Real-time updates over WebSocket",
    ],
    stack: ["React", "TypeScript", "Shadcn UI", "WebSocket", "GA4"],
    accent: "#c8ff3d",
    visual: "dashboard",
  },
  {
    title: "HRtail",
    kind: "Multi-company HR system",
    description:
      "Workforce management for multiple companies with role-based access for admins, accountants and employees.",
    highlights: [
      "Employee scheduling: sets, periods, shifts, results",
      "Attendance — standard, overtime and break hours",
      "Shift swaps, offers and requests",
    ],
    stack: ["React", "TypeScript", "REST API"],
    accent: "#8b7bff",
    visual: "calendar",
  },
  {
    title: "Quvna",
    kind: "E-commerce & live streaming",
    url: "https://quvna.com",
    description:
      "A marketplace with Steam payments and a YouTube-like live streaming system, plus a full engagement layer.",
    highlights: [
      "YouTube-like live streaming",
      "Likes, dislikes & follows",
      "Auth with Google login",
    ],
    stack: ["Vue 3", "TypeScript", "Pinia", "Tailwind CSS"],
    accent: "#ff7a45",
    visual: "stream",
  },
  {
    title: "Navbatda",
    kind: "Online queue system",
    url: "https://navbatda.uz",
    description:
      "Book a place in line online — organizations, services, workplaces and user profiles, with an admin panel that tracks queues live.",
    highlights: [
      "Real-time queue tracking via WebSocket",
      "Organizations, services & workplaces",
      "User profiles and admin panel",
    ],
    stack: ["Vue.js", "WebSocket", "REST API"],
    accent: "#3dd6ff",
    visual: "queue",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Pinia",
      "RTK Query",
      "React Hook Form",
      "SCSS / BEM",
    ],
  },
  {
    group: "Backend",
    items: ["PHP", "Laravel", "REST API", "PostgreSQL", "Docker", "WebSocket"],
  },
  {
    group: "Platforms & tools",
    items: ["Google Analytics 4", "Android TV", "Samsung Tizen", "Git"],
  },
];

export const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "Vue.js",
  "Nuxt.js",
  "Laravel",
  "PostgreSQL",
  "Tailwind CSS",
  "WebSocket",
  "Docker",
  "GA4",
];
