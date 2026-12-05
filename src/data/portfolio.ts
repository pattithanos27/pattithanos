export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  contribution: string;
  technologyTags: string[];
  note: string;
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/resume/", label: "Resume" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/ai-innovation/", label: "AI & Innovation" },
  { href: "/leadership/", label: "Leadership" },
  { href: "/contact/", label: "Contact" },
];

export const careerHighlights = [
  { value: "32+", label: "years at AT&T" },
  { value: "50+", label: "applications developed" },
  { value: "14,000+", label: "users of an enterprise solution" },
  { value: "M.S.", label: "Information Technology" },
];

export const projects: Project[] = [
  {
    id: "enterprise-call-center",
    title: "Enterprise call-center application",
    category: "Enterprise applications",
    summary:
      "Designed and developed an application and database adopted as a global company solution for call-center representatives across multiple departments.",
    contribution:
      "Full-stack application development, application and data design, requirements translation, and delivery across the software development lifecycle.",
    technologyTags: ["Full-stack delivery", "Database design", "SDLC"],
    note:
      "Project-specific architecture and outcomes are not published. Space is reserved for approved samples.",
  },
  {
    id: "dispute-management",
    title: "Customer dispute management database",
    category: "Data & workflow",
    summary:
      "Designed a Microsoft Access database that enabled 1,000 users to track customer disputes.",
    contribution:
      "Database design and development, with attention to the operational needs of dispute-management users.",
    technologyTags: ["Microsoft Access", "Database design"],
    note:
      "Further business context and screenshots can be added if approved for public use.",
  },
  {
    id: "application-delivery",
    title: "Application delivery across business teams",
    category: "Finance & operations",
    summary:
      "Designed and developed more than 50 applications for teams across multiple AT&T departments.",
    contribution:
      "Partnered with clients to define requirements and data-access needs; developed application designs and coordinated work through the SDLC.",
    technologyTags: ["Full-stack delivery", "Requirements", "SDLC"],
    note:
      "Individual application details and project outcomes are intentionally generalized.",
  },
  {
    id: "agentic-finance-workflow",
    title: "Multi-agent AI workflow exploration",
    category: "AI innovation",
    summary:
      "Collaborated with data scientists as part of AI Finance Transformation on a workflow involving multiple agents, including an email agent.",
    contribution:
      "Cross-functional collaboration on an agentic workflow. The public demonstration is a separate, synthetic simulation with an email preview only.",
    technologyTags: ["Agentic AI", "Workflow orchestration"],
    note:
      "The demonstration does not use employer data, internal prompts, or a live AI or email service.",
  },
];

export function filterPortfolioProjects(
  category: string,
  technology: string,
): Project[] {
  return projects.filter((project) => {
    const matchesCategory = category === "All" || project.category === category;
    const matchesTechnology =
      technology === "All" || project.technologyTags.includes(technology);

    return matchesCategory && matchesTechnology;
  });
}

export const careerTimeline = [
  {
    organization: "Orland School District 135",
    location: "Orland Park, Illinois",
    title: "School Board Member",
    dates: "April 2023 - Present",
    description:
      "Serve on a seven-member elected board representing the community in public-school governance.",
    highlights: [
      "Contribute to district policy, mission, vision, and strategic goals.",
      "Participate in superintendent oversight and performance evaluation.",
      "Review and monitor the annual budget and tax rate.",
      "Consider student and community needs in board decisions.",
    ],
  },
  {
    organization: "AT&T",
    location: "Chicago, Illinois",
    title: "Lead Applications Developer (Finance)",
    dates: "November 2011 - Present",
    description:
      "Provide full-stack application solutions and coordinate work across the software development lifecycle.",
    highlights: [
      "Translate client requirements into application and data-access designs.",
      "Designed and developed more than 50 applications across AT&T departments.",
      "Developed an application and database adopted as a global solution used by more than 14,000 users.",
      "Investigate and resolve user issues for existing applications.",
    ],
  },
  {
    organization: "AT&T",
    location: "Hoffman Estates, Illinois",
    title: "Systems Administrator (Credit & Collections)",
    dates: "March 2008 - November 2011",
    description:
      "Supported call-center strategies and systems, account workflows, and user acceptance testing.",
    highlights: [
      "Designed a Microsoft Access dispute-management database used by 1,000 users.",
      "Led user acceptance testing during multiple call-center conversions.",
      "Developed and implemented STRATA/CACS changes for business and consumer systems.",
    ],
  },
  {
    organization: "AT&T",
    location: "Hoffman Estates, Illinois",
    title: "Call Center Supervisor (Credit & Collections)",
    dates: "February 1998 - March 2008",
    description:
      "Led daily call-center operations and supervised a team of 24 IBEW employees.",
    highlights: [
      "Managed workload distribution across inbound and outbound teams.",
      "Handled escalations and supported employee performance.",
      "Conducted call observations and provided employee feedback.",
    ],
  },
  {
    organization: "AT&T",
    location: "Chicago Heights, Illinois",
    title: "Call Center Representative (Credit & Collections)",
    dates: "June 1994 - February 1998",
    description:
      "Worked directly with customers on billing questions, payment arrangements, and account support.",
    highlights: [
      "Analyzed customer accounts and provided billing solutions.",
      "Worked toward call performance and customer satisfaction objectives.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Application development",
    skills: ["HTML", "CSS", "JavaScript", "Java", "PHP", "XML", "ColdFusion", "Visual Basic"],
  },
  {
    title: "Data & analytics",
    skills: ["Microsoft Access", "SQL", "MySQL", "Snowflake", "Databricks", "Power BI"],
  },
  {
    title: "AI & development tools",
    skills: ["LangChain", "Arize", "AI-powered development", "Node.js", "GitHub", "Git Bash", "VS Code", "Windsurf"],
  },
  {
    title: "Business & collaboration",
    skills: ["Microsoft Excel", "Word", "PowerPoint", "Outlook", "Visio", "Project", "Jira", "Figma", "JFrog", "Flywheel"],
  },
  {
    title: "Creative software",
    skills: ["Adobe Photoshop", "Dreamweaver", "Illustrator", "Premiere Pro", "InDesign"],
  },
];

export const contactDetails = {
  email: "thanos.patti@yahoo.com",
  phone: "(708) 212-7169",
  phoneLink: "+17082127169",
  location: "Orland Park, Illinois 60462",
  linkedIn: "https://www.linkedin.com/in/patti-thanos-945597387/",
};
