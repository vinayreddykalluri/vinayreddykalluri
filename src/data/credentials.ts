export type Certification = {
  name: string;
  level: string;
  issuer: string;
  issued: string;
  expires: string;
  proves: string;
  skills: string[];
  verifyUrl: string;
};

/** Newest first. Every field is on the public Credly badge. */
export const certifications: Certification[] = [
  {
    name: "Claude Certified Developer",
    level: "Foundations",
    issuer: "Anthropic",
    issued: "2026-12-03",
    expires: "2027-12-03",
    proves: "Building and shipping production applications and agents on Claude.",
    skills: ["Agent development", "Claude API", "MCP servers", "Context engineering", "Evals and debugging"],
    verifyUrl: "https://www.credly.com/badges/ee5b5142-81f5-49cb-88be-ce3060626b66",
  },
  {
    name: "Claude Certified Associate",
    level: "Foundations",
    issuer: "Anthropic",
    issued: "2026-09-09",
    expires: "2027-09-09",
    proves: "Choosing models, evaluating their output, and using them responsibly at work.",
    skills: ["Model selection", "Output evaluation", "Prompt engineering", "Responsible AI", "Workflow integration"],
    verifyUrl: "https://www.credly.com/badges/ca5cb793-4bf6-4849-87f2-2bf0ab6d3566",
  },
];

export type Honor = {
  year: string;
  title: string;
  from: string;
  detail: string;
  href?: string;
};

/**
 * Newest first. Only honors with a certificate or a public winners page behind
 * them belong here, worded as that document words them.
 */
export const honors: Honor[] = [
  {
    year: "2022",
    title: "Hack-A-Roo, 5th prize",
    from: "University of Missouri-Kansas City",
    detail: "Team of four, Spring 2022, in the CS, Data Science and IT track.",
    href: "https://web.archive.org/web/20260611155355/https://info.umkc.edu/hack-a-roo/spring-2022-cs-data-science-it-track/",
  },
  {
    year: "2017",
    title: "First rank, Gold Medal",
    from: "VIT University",
    detail: "Top of the five-year M.S. Software Engineering programme, with a 9.24/10 CGPA.",
  },
  {
    year: "2016",
    title: "Project Based Learning Award, second place",
    from: "VIT University",
    detail: "In M.S. Software Engineering, for the Fall 2016-17 semester.",
  },
  {
    year: "2016",
    title: "Meritorious Award, twice",
    from: "VIT University",
    detail: "For academic achievement: rank VI in 2015-16, then rank IV in 2016.",
  },
  {
    year: "2015",
    title: "Organizer, Android Amaze '15",
    from: "Android Club, VIT University Chennai",
    detail: "A 24-hour app-building event with 1,400 people on site and 3,400 online, recorded on an Asia Book of Records certificate.",
  },
];
