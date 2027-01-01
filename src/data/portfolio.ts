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
    organization: "AT&T",
    location: "Chicago, Illinois",
    title: "Lead Applications Developer (Finance)",
    dates: "2011 - Current",
    description:
      "Lead application delivery and technology modernization through hands-on development, AI initiatives, and partnership with business teams.",
    highlights: [
      "Selected to help lead AT&T's technology modernization, introducing AI tools, improving development processes, and creating training resources.",
      "Played a key technical leadership role in developing AT&T's first agentic AI Finance application, automating bank reconciliation, journal entries, and other financial processes.",
      "Led the development of Human-in-the-Loop (HITL) controls, AI safeguards, and reusable frameworks to support secure and consistent AI development.",
      "Managed and maintained more than 50 legacy applications while taking on new AI development initiatives.",
      "Led full-stack development of more than 50 enterprise applications across AT&T.",
      "Partnered with business teams to define requirements, guide technical solutions, and deliver applications that meet business needs.",
      "Designed and developed an enterprise-wide application and database supporting more than 14,000 users across AT&T departments.",
    ],
  },
  {
    organization: "Orland School D135",
    location: "Orland Park, IL",
    title: "School Board Member",
    dates: "2023 - Current",
    description:
      "Serve the community as one of seven elected officials and Board Secretary on the local school board for a K-8 public school district.",
    highlights: [
      "Serve the community as one of seven elected officials on the local school board in a K-8 public school district.",
      "Adopt and write policies under Illinois state laws and regulations for the management and governance of a public-school district serving more than 5,200 students.",
      "Direct the superintendent, as chief executive officer, in managing day-to-day district operations and carrying out written policies.",
      "Establish goals, mission, and vision for the school district.",
    ],
  },
  {
    organization: "AT&T",
    location: "Chicago, Illinois",
    title: "Systems Administrator",
    dates: "2008 - 2011",
    description:
      "Supported call-center strategies and systems, account workflows, and user acceptance testing.",
    highlights: [
      "Designed and developed a Microsoft Access dispute-management database used by more than 1,000 people.",
      "Managed call-center strategies and system performance to improve operational efficiency and customer service.",
      "Led user acceptance testing for multiple call-center conversions.",
      "Monitored account workflows and collection strategies within Collection Management Systems.",
      "Led development of model-based decision software that generated visual diagrams for business and consumer operations.",
    ],
  },
  {
    organization: "AT&T",
    location: "Chicago, Illinois",
    title: "Call Center Supervisor",
    dates: "1998 - 2008",
    description:
      "Led and supervised a team of 24 IBEW union employees, providing daily direction, coaching, and performance support.",
    highlights: [
      "Managed daily workloads across inbound and outbound call-center teams.",
      "Resolved escalated customer issues and led call-center strategies to improve performance and customer satisfaction.",
      "Conducted monthly call observations, providing employee feedback and coaching.",
      "Managed team performance and collection strategies to meet monthly objectives.",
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
  {
    title: "Server & network operations",
    skills: [
      "Server maintenance",
      "Security patching",
      "Windows",
      "Azure",
      "Linux",
      "Operating systems",
      "Network services",
      "System configuration",
    ],
  },
];

export const resumeSkillSummary = [
  "Software Development",
  "Programming & Analytics",
  "Database Management",
  "AI & Automation",
  "Full Stack Development",
  "UI/UX Design",
  "App Integration",
  "Technical Solutions",
];

export const contactDetails = {
  email: "thanos.patti@yahoo.com",
  phone: "(708) 212-7169",
  phoneLink: "+17082127169",
  location: "Orland Park, Illinois 60462",
  linkedIn: "https://www.linkedin.com/in/patti-thanos-945597387/",
};
