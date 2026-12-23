export interface Role {
  title: string;
  period: string;
  summary: string;
  bullets: string[];
  tags?: string[];
}

export interface ExperienceEntry {
  company: string;
  companyFull?: string;
  url: string;
  location: string;
  period: string;
  roles: Role[];
}

export interface Project {
  name: string;
  url: string;
  summary: string;
  stack: string[];
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: "Rodrigo He",
  role: "Software Engineer",
  company: "BCI",
  companyUrl: "https://www.bci.ca/",
  location: "Victoria, BC",
  email: "contact@rodrigohe.ca",
  siteUrl: "https://rodrigohe.ca",
  tagline: "Software Engineer at BCI · Victoria, BC",
  bio: [
    "Software engineer at BCI building AI-powered internal tools for private markets investment teams.",
    "I work across the full stack — React, Next.js, Python, and Azure — with a focus on LLM integrations, custom MCP tooling, and internal productivity workflows.",
  ],
  socials: {
    github: "https://github.com/rodrigohe",
    linkedin: "https://www.linkedin.com/in/rodrigo-he/",
    email: "mailto:contact@rodrigohe.ca",
  },
  experience: [
    {
      company: "BCI",
      companyFull: "BC Investment Management Corporation",
      url: "https://www.bci.ca/",
      location: "Victoria, BC",
      period: "Sep 2025 – Present",
      roles: [
        {
          title: "Software Engineer I",
          period: "Jan 2026 – Present",
          summary:
            "Building AI-powered internal tools for private markets investment teams using Next.js, Python, and Azure.",
          bullets: [
            "Design and ship full-stack internal applications integrating LLMs into private markets research and investment workflows using Next.js, Python, and Azure.",
            "Collaborate closely with investment teams to translate complex analytical workflows into fast, reliable internal productivity tools.",
          ],
          tags: ["Next.js", "React", "Python", "Azure", "LLMs"],
        },
        {
          title: "Software Engineer",
          period: "Sep 2025 – Dec 2025",
          summary:
            "Built custom MCP servers and LLM-integrated full-stack applications; won the company-wide hackathon.",
          bullets: [
            "Engineered custom Model Context Protocol (MCP) servers and LLM-integrated full-stack applications for internal engineering and investment workflows.",
            "Won the company-wide hackathon with an AI-assisted internal workflow prototype.",
          ],
          tags: ["MCP", "TypeScript", "Python", "LLMs"],
        },
      ],
    },
    {
      company: "BC Pension Corporation",
      url: "https://www.bcpensioncorp.ca/",
      location: "Victoria, BC",
      period: "May 2023 – Dec 2023",
      roles: [
        {
          title: "ETL Developer (Co-op)",
          period: "May 2023 – Dec 2023",
          summary:
            "Built and optimized MS SQL Server / SSIS pipelines, reducing daily ETL runtime by 28% (2.5 hours).",
          bullets: [
            "Engineered and deployed ETL pipelines for new data sources using MS SQL Server, SSIS, and T-SQL stored procedures and views.",
            "Optimized daily ETL completion by 28% (2.5 hours) by restructuring job execution order through dependency analysis.",
            "Built Python and PowerShell automation scripts to streamline recurring workflows for the Analytics team.",
          ],
          tags: ["SQL Server", "SSIS", "T-SQL", "Python", "PowerShell"],
        },
      ],
    },
    {
      company: "BCI",
      companyFull: "BC Investment Management Corporation",
      url: "https://www.bci.ca/",
      location: "Victoria, BC",
      period: "Sep 2022 – Apr 2023",
      roles: [
        {
          title: "Technical Business Analyst (Co-op)",
          period: "Sep 2022 – Apr 2023",
          summary:
            "Delivered features and fixes on the private equity valuations and transactions platform on Appian.",
          bullets: [
            "Delivered feature enhancements and bug fixes for private equity valuation and transaction applications built on Appian.",
            "Partnered with cross-functional stakeholders to gather technical requirements, author support documentation, and manage Agile user stories.",
          ],
          tags: ["Appian", "Agile", "Jira"],
        },
      ],
    },
  ] satisfies ExperienceEntry[],
  education: [
    {
      school: "University of Victoria",
      degree: "Bachelor of Software Engineering (BSEng)",
      location: "Victoria, BC",
      period: "2018 – 2024",
      coursework:
        "Data Structures & Algorithms, Artificial Intelligence, Database Systems, Data Mining, Systems for Massive Datasets, Security Engineering, Software Testing",
    },
  ],
  /**
   * Set `showEarlierProjects` to `false` anytime you want to hide university
   * projects from the homepage, or replace items below with newer side builds.
   */
  showEarlierProjects: true,
  projects: [
    {
      name: "VikesPlace",
      url: "https://github.com/vikesplace/vikesplace",
      summary:
        "Full-stack campus marketplace for UVic students with ELK search and a Neo4J recommendation engine.",
      stack: ["FastAPI", "Elasticsearch", "Neo4J", "Kafka", "Docker"],
      bullets: [
        "Built a full-stack student marketplace featuring ELK-powered search and a Neo4J recommendation engine based on browsing history and proximity.",
        "Containerized backend services with Docker across MongoDB, PostgreSQL, and Kafka.",
      ],
    },
    {
      name: "CLI Secure Messaging",
      url: "https://github.com/rodrigohe/python-cli-secure-messaging",
      summary:
        "End-to-end encrypted command-line messaging client implementing Signal's X3DH handshake and AES-GCM.",
      stack: ["Python", "X3DH", "AES-GCM"],
      bullets: [
        "Implemented Signal's Extended Triple Diffie-Hellman (X3DH) key agreement and AES-GCM encryption with perfect forward secrecy in Python.",
      ],
    },
    {
      name: "MisterED",
      url: "https://github.com/uvic-teach/project-m1-team1",
      summary:
        "Microservice-based mock emergency department waitlist platform deployed with Docker and Azure.",
      stack: ["Flask", "React", "MS SQL", "Docker", "Azure"],
      bullets: [
        "Developed a containerized microservice application with Flask, React, and Azure SQL Database to manage mock emergency department waitlists.",
      ],
    },
  ] satisfies Project[],
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C", "HTML / CSS"],
    },
    {
      label: "Frameworks & AI",
      items: ["Next.js", "React", "FastAPI", "Flask", "LLM Integrations", "MCP", "Tailwind CSS"],
    },
    {
      label: "Cloud & Data",
      items: ["Azure", "Docker", "PostgreSQL", "MS SQL Server", "SSIS", "Elasticsearch", "MongoDB", "Neo4J"],
    },
    {
      label: "Tools",
      items: ["Git", "Linux", "Pytest", "Jira", "Confluence", "Appian"],
    },
  ] satisfies SkillGroup[],
};
