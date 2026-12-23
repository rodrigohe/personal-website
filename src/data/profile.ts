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
    "I work across the full stack — Next.js, FastAPI, Python, Azure, and Terraform — focusing on LLM integrations, MCP servers, and internal productivity tooling.",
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
            "Building AI-powered full-stack applications and Azure infrastructure (Next.js, FastAPI, PostgreSQL, Terraform) for private markets teams.",
          bullets: [
            "Integrate LLMs and market data APIs into full-stack internal applications using Next.js, FastAPI, Azure, and PostgreSQL, refining output quality with prompt evaluation.",
            "Provision and manage multi-environment Azure infrastructure with Terraform to ensure consistent deployments.",
          ],
          tags: ["Next.js", "FastAPI", "Python", "Azure", "Terraform", "PostgreSQL"],
        },
        {
          title: "Software Engineering Intern",
          period: "Sep 2025 – Dec 2025",
          summary:
            "Engineered Azure-hosted MCP servers and LLM-integrated internal tooling; won the company-wide hackathon.",
          bullets: [
            "Engineered Azure-hosted MCP servers (FastMCP) enabling LLM integrations across internal workflows.",
            "Won the company-wide hackathon with a multi-model AI review prototype.",
          ],
          tags: ["FastMCP", "TypeScript", "Python", "Azure", "LLMs"],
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
            "Built SQL Server / SSIS pipelines, cut daily ETL runtime by 28% (2.5 hours), and automated 30+ daily analytics reports.",
          bullets: [
            "Engineered SQL Server / SSIS pipelines and 10+ T-SQL procedures, cutting daily ETL runtime by 28% (2.5 hours) via dependency restructuring.",
            "Built Python and PowerShell automation scripts eliminating daily manual refreshes across 30+ analytics reports.",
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
            "Shipped 40+ enhancements and fixes on private equity valuation applications built on Appian.",
          bullets: [
            "Delivered 40+ features, bug fixes, and HTML/CSS PDF export templates for financial valuation applications on Appian.",
            "Partnered with cross-functional stakeholders on requirements, Confluence documentation, and Agile delivery.",
          ],
          tags: ["Appian", "HTML / CSS", "Agile"],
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
        "Data Mining, Machine Learning, Artificial Intelligence, Database Systems, Software Architecture",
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
        "Built a full-stack student marketplace featuring ELK-powered search and a Neo4J recommendation engine containerized with Docker.",
      ],
    },
    {
      name: "CLI Secure Messaging",
      url: "https://github.com/rodrigohe/python-cli-secure-messaging",
      summary:
        "End-to-end encrypted command-line messaging client implementing Signal's X3DH handshake and AES-GCM.",
      stack: ["Python", "X3DH", "AES-GCM"],
      bullets: [
        "Implemented Signal's X3DH key agreement and AES-GCM encryption with perfect forward secrecy in Python.",
      ],
    },
    {
      name: "ED Manager",
      url: "https://github.com/uvic-teach/project-m1-team1",
      summary:
        "Microservice-based mock emergency department waitlist and triage platform deployed with Docker and Azure.",
      stack: ["Flask", "React", "Docker", "Azure"],
      bullets: [
        "Built a containerized microservice platform with Flask, React, and Azure SQL Database for mock emergency department waitlists.",
      ],
    },
  ] satisfies Project[],
  skills: [
    {
      label: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "SQL (T-SQL, PostgreSQL)", "Java", "C", "PowerShell"],
    },
    {
      label: "Frameworks & AI",
      items: ["Next.js", "React", "FastAPI", "Flask", "FastMCP", "Tailwind CSS", "scikit-learn"],
    },
    {
      label: "Cloud & Infra",
      items: ["Azure", "Terraform", "Docker", "GitHub Actions", "Azure DevOps"],
    },
    {
      label: "Data",
      items: ["PostgreSQL", "MS SQL Server", "SSIS", "Elasticsearch", "MongoDB", "Neo4J", "Kafka"],
    },
  ] satisfies SkillGroup[],
};
