export type ProjectItem = {
  name: string;
  type: "Platform" | "Product" | "Mobile App";
  period: string;
  problem: string;
  solution: string;
  stack: string[];
  impact: string;
  href?: string;
  hrefLabel?: string;
};

export const projects: ProjectItem[] = [
  {
    name: "Revisitly",
    type: "Product",
    period: "2026",
    problem:
      "Links, notes and screenshots pile up across devices, and by the time one matters nobody remembers where it was saved or what it was called.",
    solution:
      "Designed a Spring Boot 3 and Java 21 modular monolith, an API plus a worker, with pgvector retrieval and a Postgres-backed job queue. One database does the work of three, so there is no Kafka or Redis to run. Deployed on Railway and Cloudflare Workers.",
    stack: ["Java 21", "Spring Boot 3", "PostgreSQL", "pgvector", "LLM", "Railway", "Cloudflare Workers"],
    impact:
      "A second brain for everything you save. An LLM organizes it, search works by meaning, and Ask answers from your own saves with the sources cited.",
    href: "https://revisitly.app",
    hrefLabel: "revisitly.app",
  },
  {
    name: "Work Visa Insights",
    type: "Platform",
    period: "2025 - Present",
    problem:
      "Employer sponsorship data for U.S. work visas is scattered across large, messy public datasets, so applicants and employers have no reliable way to see real sponsorship trends.",
    solution:
      "Built a backend platform that aggregates and analyzes USCIS, H-1B, and PERM public datasets, with ETL pipelines and normalized PostgreSQL schemas that clean, deduplicate, and load multi-year data for accurate reporting.",
    stack: ["Java", "Spring Boot", "PostgreSQL", "ETL", "REST APIs"],
    impact:
      "Turns raw federal filing data into employer sponsorship trends and visa outcome insights, served through Spring Boot REST APIs with filtering, search, and pagination.",
    href: "https://workvisainsights.com",
    hrefLabel: "workvisainsights.com",
  },
  {
    name: "Spryngboard",
    type: "Product",
    period: "2026",
    problem:
      "Good career advice arrives in a conversation and is gone by Monday: the follow-up is never sent and the next meeting starts from zero.",
    solution:
      "Built the backend: a Spring Boot API and a Python FastAPI coaching service behind a Next.js web app, on Postgres and Redis. The coach grounds its advice in each person's own mentors, meetings and action items.",
    stack: ["Java", "Spring Boot", "Python", "FastAPI", "Next.js", "PostgreSQL", "Redis", "Railway"],
    impact:
      "An AI career coach and mentor tracker, in beta, that turns each career conversation into the next step.",
    href: "https://spryngboard.ai",
    hrefLabel: "spryngboard.ai",
  },
  {
    name: "Play Together",
    type: "Mobile App",
    period: "2024 - 2026",
    problem:
      "Couples wanted something light and shared to do together, rather than another feed to scroll.",
    solution:
      "Built and shipped a Flutter app of interactive relationship games — compatibility, truth or dare, and personalised date-night ideas — with Firebase for real-time sync across devices, each module carrying its own game logic.",
    stack: ["Flutter", "Dart", "Firebase", "Google Play"],
    impact:
      "Published on Google Play with full ownership of the delivery lifecycle: testing, release management, and ongoing updates. Previously released as Flames Match.",
    href: "https://play.google.com/store/apps/details?id=com.flutter_match.flames_match",
    hrefLabel: "View on Google Play",
  },
  {
    name: "Keep Motive",
    type: "Mobile App",
    period: "2024",
    problem:
      "A daily quote should take seconds, not arrive wrapped in feeds, streaks of guilt, and noise.",
    solution:
      "Built a small, focused Flutter app that does one thing: deliver a single motivational quote each day.",
    stack: ["Flutter", "Google Play"],
    impact:
      "One quote, every day, published on Google Play. Opened in seconds and closed feeling slightly better.",
    href: "https://play.google.com/store/apps/details?id=com.keep_motive.keep_motive",
    hrefLabel: "View on Google Play",
  },
];
