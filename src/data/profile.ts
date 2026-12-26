/** What a hiring reader looks for, in the order they tend to look for it. */
export const primaryNav = [
  { label: "Work", href: "/projects", hint: "Projects and outcomes" },
  { label: "Career", href: "/career", hint: "Roles since 2017" },
  { label: "Skills", href: "/skills", hint: "Ranked by use" },
  { label: "Writing", href: "/blog", hint: "Engineering notes" },
  { label: "About", href: "/about", hint: "Background, education" },
] as const;

/** Reachable from the menu, the footer and the pages they belong to. */
export const secondaryNav = [
  { label: "Apps", href: "/apps", hint: "On Google Play" },
  { label: "Timeline", href: "/timeline", hint: "2012 to now" },
] as const;

export const siteConfig = {
  name: "Vinay Reddy Kalluri",
  shortName: "VRK",
  role: "Lead Software Engineer",
  location: "Atlanta, Georgia, USA",
  headline:
    "Building high-throughput microservices and event platforms that scale with confidence.",
  summary:
    "Lead backend engineer with 8+ years designing high-throughput microservices for healthcare enterprise platforms — event-driven architecture on Kafka, resilient API design with timeouts, retries and idempotency, and cloud-native delivery on AWS.",
  mission:
    "I focus on backend systems that improve reliability, decision speed, and service quality at scale. My long-term vision is to build nationally impactful software infrastructure and engineering practices aligned with the U.S. national interest.",
  metrics: [
    {
      label: "Data Pipelines",
      value: "75% faster",
      detail: "Migration and ETL modernization",
    },
    {
      label: "Experience",
      value: "8+ Years",
      detail: "Backend systems across healthcare and enterprise",
    },
    {
      label: "Core Streaming",
      value: "Kafka",
      detail: "Event-driven architecture and real-time sync",
    },
    {
      label: "Cloud Platform",
      value: "AWS",
      detail: "Production workloads and CI/CD automation",
    },
  ],
  contact: {
    email: "vinayreddykalluri@gmail.com",
    phone: "+1 (660) 492-8656",
    linkedin: "https://linkedin.com/in/vinayreddykalluri",
    github: "https://github.com/vinayreddykalluri",
    medium: "https://vinayreddykalluri.medium.com",
  },
  aboutNarrative: [
    "I started my engineering journey in India, where I built my foundation in software engineering and earned recognition for both technical depth and leadership. During this phase, I worked on event-driven enterprise systems and learned how architecture decisions directly affect business outcomes.",
    "After moving to the United States for my M.S. in Computer Science at the University of Missouri-Kansas City, I deepened my focus on scalable backend platforms, distributed systems, and measurable product impact.",
    "Today, I am a Lead Software Engineer in Atlanta. I lead a team of four, delivering low-latency microservices, fault-tolerant data pipelines, and cloud-native systems that operate reliably under production pressure.",
    "Outside the day job, I build and run LLM products end to end, and hold two Anthropic certifications for building with Claude.",
  ],
  journey: [
    {
      year: "2012-2017",
      title: "Software Foundation in India",
      description:
        "Built core engineering discipline during graduate studies while leading campus technical communities and shipping production-grade systems.",
    },
    {
      year: "2017-2021",
      title: "Enterprise Backend and Event Architectures",
      description:
        "Worked on high-volume enterprise workflows, where event-driven architecture and observability became central to reliability and decision speed.",
    },
    {
      year: "2022-2023",
      title: "U.S. Graduate Depth in Computer Science",
      description:
        "Completed M.S. in Computer Science at UMKC with research exposure and hackathon outcomes focused on scalable and data-intensive platforms.",
    },
    {
      year: "2023-Present",
      title: "Leading Backend Engineering in Atlanta",
      description:
        "Own and evolve low-latency microservices, cloud-native data pipelines, and production systems designed for sustained reliability at scale.",
    },
  ],
  mindset: [
    "Design for reliability first, then optimize for velocity.",
    "Treat observability as a product feature, not an afterthought.",
    "Build systems that are explainable to both engineers and stakeholders.",
    "Use architecture to reduce long-term operational load.",
  ],
  achievements: [
    "Automated a backend workflow and reduced manual processing effort by 40%.",
    "Led a complete data migration with parallel processing and batch orchestration, cutting end-to-end load time by 75%.",
    "Improved API throughput by 20% through asynchronous execution, Redis caching, and JVM tuning.",
  ],
  credentials: {
    headline:
      "Lead Software Engineer | Java & Microservices | Cloud & API Architecture | Scalable & Secure Systems | Engineering Leader",
    publication: {
      title:
        "Real-Time Driver Fatigue or Drowsiness Detection System Using Face Image Stream",
      venue: "International Journal of Civil Engineering and Technology, 8(11), pp. 793-802",
      date: "Nov 2017",
    },
    languages: ["English (professional)", "Telugu (native)"],
  },

  education: [
    {
      degree: "M.S. in Computer Science",
      institution: "University of Missouri-Kansas City, USA",
      period: "Jan 2022 - May 2023",
      logo: "/education/umkc-logo.png",
      logoAlt: "University of Missouri-Kansas City logo",
      details: [
        "GPA: 3.9/4.0",
        "5th prize, Hack-A-Roo hackathon",
        "Graduate Research Assistant",
      ],
    },
    {
      degree: "M.S. in Software Engineering",
      institution: "VIT University, India",
      period: "Jun 2012 - May 2017",
      logo: "/education/vit-logo.png",
      logoAlt: "VIT University logo",
      details: ["GPA: 9.24/10", "First rank, Gold Medal", "President, Android Club"],
    },
  ],
  workAuthorization: {
    visa: "H-1B (Open to Transfer)",
    availability: "Remote / Hybrid / Onsite (U.S.)",
  },
  footerTagline:
    "Engineering calm, scalable backend systems for real-world impact.",
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinayreddykalluri.com"
).replace(/\/$/, "");
