export const siteCopy = {
  name: "Bolloju Sai Sreeharsha",
  displayName: "Sai Sreeharsha",
  email: "sreeh190206@gmail.com",
  phone: "+91-9391323593",
  github: "https://github.com/sreehb-123",
  linkedin: "https://linkedin.com/in/bolloju-sai-sreeharsha",
  education: {
    degree: "B.Tech Computer Science and Engineering",
    institution: "Indian Institute of Technology Dharwad",
    duration: "2023 - 2027",
    cgpa: "8.50",
  },
  intro:
    "B.Tech CSE student at IIT Dharwad, currently working as an SDE intern at Siemens. I focus on backend systems, AI / RAG, cloud infrastructure, and developer tooling that solves real operational problems.",
};

export const navLinks = [
  { label: "Work", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const experience = [
  {
    company: "Siemens",
    role: "Software Development Engineer Intern",
    duration: "July 2026 - December 2026",
    technologies: ["AWS", "Datadog", "Jira", "CI/CD"],
    bullets: [
      "Developed an automated pipeline to identify missing Datadog monitors across AWS resources and generate reports highlighting monitoring gaps.",
      "Automated Jira ticket creation for detected monitoring gaps, enabling systematic tracking and remediation of infrastructure monitoring issues.",
      "Implemented validation logic to reconcile Jira ticket status with actual monitor configuration on subsequent pipeline runs, automatically validating resolved issues or reopening tickets when monitors remained missing.",
      "Contributed to migration of team repositories from GitLab to GitHub Enterprise, supporting repository transition and workflow validation.",
    ],
  },
  {
    company: "IIT Dharwad Websites",
    role: "Freelance Web Developer",
    duration: "January 2025 - July 2025",
    technologies: ["React", "Tailwind", "Strapi", "Nginx"],
    bullets: [
      "Developed and deployed multiple institute websites including R&D and Civil Department websites using React and Strapi CMS.",
      "Designed responsive and accessible UI, enabling non-technical staff to manage content independently.",
      "Deployed applications on Linux VM using Nginx, handling server configuration and hosting.",
    ],
  },
] as const;

export const projects = [
  {
    title: "AI Agentic Pipeline for VC Decision Support",
    context: "Inter IIT Tech Meet 14.0",
    category: "Agentic RAG / Decision Support",
    summary:
      "An agentic RAG system that helps VCs evaluate startups using real-time data from applications and meetings.",
    technologies: ["Python", "FastAPI", "Pathway", "MongoDB", "Kafka", "LLMs", "RAG"],
    highlights: [
      "Designed a multi-agent pipeline to automate pitch screening and generate decisions based on VC preferences.",
      "Enabled real-time transcript indexing for live meeting Q&A and automated extraction of CRM and due diligence information.",
      "Developed a scalable backend integrating FastAPI, Kafka CDC, and Pathway for streaming data processing.",
    ],
    accent: "cyan",
  },
  {
    title: "VerifyIT",
    context: "Student Leave & Security Management System",
    category: "Mobile Workflow System",
    summary:
      "A mobile leave-management system with role-based workflows for students, wardens, and security staff.",
    technologies: ["React Native", "TypeScript", "Node.js", "Express", "MongoDB", "Firebase", "Nodemailer"],
    highlights: [
      "Implemented QR-based entry/exit tracking with timestamped activity logs and status updates for security operations.",
      "Developed REST APIs with role-based access control and MongoDB integration.",
      "Integrated Firebase authentication and Nodemailer-based email notifications.",
    ],
    accent: "violet",
  },
] as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["C", "C++", "Python", "JavaScript"],
  },
  {
    label: "Web & Backend",
    items: ["React.js", "React Native", "Node.js", "Express.js", "FastAPI", "REST APIs", "Strapi CMS"],
  },
  {
    label: "Data & Infrastructure",
    items: ["MongoDB", "MySQL", "AWS", "Nginx", "Git", "GitHub", "Bash", "Postman"],
  },
] as const;

export const extracurriculars = [
  {
    title: "PR Team Member",
    org: "Career Development Cell, IIT Dharwad",
    bullets: ["Coordinated placement processes for 10+ companies.", "Managed communications and logistics."],
  },
  {
    title: "Python Workshop Mentor",
    org: "IIT Dharwad",
    bullets: ["Mentored students in Python programming.", "Covered data structures, OOP, and problem solving."],
  },
] as const;
