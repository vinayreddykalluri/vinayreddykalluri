export type TimelineCategory =
  | "Career"
  | "Project"
  | "Award"
  | "Learning"
  | "Publication";

export type TimelineEvent = {
  year: number;
  date: string;
  title: string;
  category: TimelineCategory;
  details: string;
  /** Organisation the event belongs to, so its mark can anchor the entry. */
  org?: { name: string; domain?: string };
  /**
   * Where the entry leads. Only set when there is somewhere real to go — either
   * a deep link into the page that carries the detail, or primary evidence
   * upstream. An entry with no destination stays plain text rather than
   * pointing at a page that repeats the same sentence.
   */
  link?: { href: string; label: string; external?: boolean };
};

export const timelineEvents: TimelineEvent[] = [
  {
    year: 2012,
    date: "2012-06-01",
    title: "Began M.S. Software Engineering at VIT",
    link: { href: "/about#education", label: "Education detail" },
    category: "Learning",
    org: { name: "VIT University", domain: "vit.ac.in" },
    details:
      "Started the five-year integrated programme at Vellore Institute of Technology — the beginning of the engineering foundation everything since is built on.",
  },
  {
    year: 2015,
    date: "2015-03-21",
    title: "Organized Android Amaze '15",
    link: { href: "/about#recognition", label: "Honors" },
    category: "Award",
    org: { name: "VIT University", domain: "vit.ac.in" },
    details:
      "A 24-hour app-building event with 1,400 people on site and 3,400 online, recorded on an Asia Book of Records certificate.",
  },
  {
    year: 2015,
    date: "2015-07-01",
    title: "Led the Android Student Club as President",
    link: { href: "/about#education", label: "Education detail" },
    category: "Learning",
    org: { name: "VIT University", domain: "vit.ac.in" },
    details:
      "Ran workshops, hackathons and app-building sessions for 100+ students on the Android SDK and Java — the first taste of mentoring engineers rather than only writing code.",
  },
  {
    year: 2016,
    date: "2016-12-01",
    title: "Second place, Project Based Learning Award",
    link: { href: "/about#recognition", label: "Honors" },
    category: "Award",
    org: { name: "VIT University", domain: "vit.ac.in" },
    details:
      "Awarded in M.S. Software Engineering for the Fall 2016-17 semester.",
  },
  {
    year: 2017,
    date: "2017-05-01",
    title: "Graduated Rank #1 with the Gold Medal",
    link: { href: "/about#education", label: "Education detail" },
    category: "Award",
    org: { name: "VIT University", domain: "vit.ac.in" },
    details:
      "Finished first in the class with a 9.24/10 GPA, honoured with the Gold Medal for academic excellence across the full five-year programme.",
  },
  {
    year: 2017,
    date: "2017-11-28",
    title: "Published Driver Fatigue Detection Paper",
    link: { href: "/about#recognition", label: "Publication detail" },
    category: "Publication",
    details:
      "Published in the International Journal of Civil Engineering and Technology on real-time driver fatigue and drowsiness detection from face image streams.",
  },
  {
    year: 2017,
    date: "2017-09-01",
    title: "Started at Cognizant",
    link: { href: "/career#cognizant", label: "Role detail" },
    org: { name: "Cognizant", domain: "cognizant.com" },
    category: "Career",
    details:
      "Joined as Programmer Analyst and began building enterprise healthcare microservices.",
  },
  {
    year: 2019,
    date: "2019-11-25",
    title: "Joined Legato Health Technologies",
    link: { href: "/career#carelon", label: "Role detail" },
    org: { name: "Carelon", domain: "carelon.com" },
    category: "Career",
    details:
      "Built high-throughput healthcare services and Kafka-based interoperability pipelines.",
  },
  {
    year: 2021,
    date: "2021-12-01",
    title: "Transitioned to U.S. Graduate Journey",
    category: "Learning",
    details:
      "Moved focus toward advanced systems design and graduate studies in the United States.",
  },
  {
    year: 2022,
    date: "2022-01-15",
    title: "Started M.S. in Computer Science (UMKC)",
    link: { href: "/about#education", label: "Education detail" },
    org: { name: "UMKC", domain: "umkc.edu" },
    category: "Learning",
    details:
      "Pursued advanced study in scalable systems while expanding applied research work.",
  },
  {
    year: 2023,
    date: "2023-03-01",
    title: "Consulted at Hays (Client: Anthem)",
    link: { href: "/career#hays", label: "Role detail" },
    org: { name: "Hays", domain: "hays.com" },
    category: "Career",
    details:
      "Led AWS microservices migration and streaming architecture improvements.",
  },
  {
    year: 2023,
    date: "2023-05-15",
    title: "Graduated with M.S. CS (GPA 3.9)",
    link: { href: "/about#education", label: "Education detail" },
    org: { name: "UMKC", domain: "umkc.edu" },
    category: "Learning",
    details:
      "Completed graduate degree at UMKC with a research assistantship and 5th prize at the Hack-A-Roo hackathon.",
  },
  {
    year: 2024,
    date: "2024-01-05",
    title: "Joined UST as Developer III",
    link: { href: "/career#ust", label: "Role detail" },
    org: { name: "UST", domain: "ust.com" },
    category: "Career",
    details:
      "Took ownership of high-impact backend initiatives for Elevance Health systems.",
  },
  {
    year: 2024,
    date: "2024-07-10",
    title: "Completed Enterprise Migration Program",
    link: { href: "/career#ust", label: "Role detail" },
    org: { name: "UST", domain: "ust.com" },
    category: "Project",
    details:
      "Cut end-to-end migration load time by 75% through parallel processing, SQL optimization, and batch orchestration.",
  },
  {
    year: 2025,
    date: "2025-08-01",
    title: "Launched Work Visa Insights Direction",
    link: { href: "/projects#work-visa-insights", label: "Case study" },
    category: "Project",
    details:
      "Started shaping a mission-driven platform focused on immigration clarity and trusted guidance.",
  },
  {
    year: 2026,
    date: "2026-01-15",
    title: "Shipped Play Together on Google Play",
    link: { href: "/projects#play-together", label: "Case study" },
    category: "Project",
    details:
      "Released the Flutter and Firebase relationship-games app, owning testing, release management, and updates end to end.",
  },
  {
    year: 2026,
    date: "2026-09-29",
    title: "Contribution merged into Spring AI",
    link: {
      href: "https://github.com/spring-projects/spring-ai/commit/ecb2de2bfc8f0472fcd35703fa1b979260ac31c1",
      label: "Commit ecb2de2",
      external: true,
    },
    category: "Project",
    org: { name: "Spring", domain: "spring.io" },
    details:
      "A fix closing the resource stream in the PDF document readers landed in spring-projects/spring-ai, on both main and the 2.0.x maintenance branch.",
  },
  {
    year: 2026,
    date: "2026-09-01",
    title: "Promoted to Lead I - Software Engineering",
    link: { href: "/career#ust", label: "Role detail" },
    org: { name: "UST", domain: "ust.com" },
    category: "Career",
    details:
      "Stepped up to lead a team of four on backend delivery at UST for Elevance Health platforms.",
  },
  {
    year: 2026,
    date: "2026-01-10",
    title: "Expanded Public Technical Writing",
    link: { href: "/blog", label: "Writing" },
    category: "Learning",
    details:
      "Committed to sharing backend architecture and engineering strategy insights publicly.",
  },
  {
    year: 2026,
    date: "2026-09-09",
    title: "Claude Certified Associate, Foundations",
    link: {
      href: "https://www.credly.com/badges/ca5cb793-4bf6-4849-87f2-2bf0ab6d3566",
      label: "Credly badge",
      external: true,
    },
    category: "Learning",
    org: { name: "Anthropic", domain: "anthropic.com" },
    details:
      "Passed Anthropic's proctored exam on model selection, output evaluation, prompt engineering and responsible use.",
  },
  {
    year: 2026,
    date: "2026-12-03",
    title: "Claude Certified Developer, Foundations",
    link: {
      href: "https://www.credly.com/badges/ee5b5142-81f5-49cb-88be-ce3060626b66",
      label: "Credly badge",
      external: true,
    },
    category: "Learning",
    org: { name: "Anthropic", domain: "anthropic.com" },
    details:
      "Passed Anthropic's proctored exam on building production applications and agents: the Claude API, MCP servers, context engineering and evals.",
  },
];
