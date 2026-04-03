export const siteConfig = {
  name: "Jason Chai",
  title: "Automation & Software Engineer",
  description:
    "Automation and software engineer with hands-on experience delivering end-to-end business process automation and internal systems using Microsoft Power Platform, RPA, and custom development.",
  email: "jasonchai25@outlook.com",
  location: "Seremban, Malaysia (open to relocate)",
  phone: "019-2033111",
  socials: {
    github: "https://github.com/jasonchxi",
    linkedin: "https://linkedin.com/in/jasonchxi",
  },
};

export const aboutText = `
Automation and software engineer with hands-on experience delivering end-to-end business process automation and internal systems using Microsoft Power Platform, RPA, and custom development. Proven ability to convert manual and attended workflows into scalable unattended automation, optimize runtime and cost, and build business-facing applications. Strong foundation in C#, SQL Server, system integration, and enterprise IT practices.
`;

export const skills = [
  "Power Apps",
  "Power Automate",
  "SharePoint",
  "C#",
  ".NET Framework",
  "PHP",
  "JavaScript",
  "HTML & CSS",
  "SQL Server",
  "UiPath",
  "REST APIs",
  "Azure DevOps",
  "Git",
  "GitHub",
];

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "Stock Requisition System",
    description:
      "Full-featured stock requisition system built on Microsoft Power Platform — integrating stock request creation, approval workflows, cut-off scheduling, and dynamic reporting.",
    tags: ["Power Apps", "Power Automate", "SharePoint"],
  },
  {
    title: "Unattended RPA Execution Framework",
    description:
      "Custom unattended execution workaround that eliminated the need for 5 paid UiPath unattended licenses. Reduced daily workflow runtime from 45 minutes to just 3 minutes through process re-engineering and parallel task execution.",
    tags: ["Power Automate Desktop", "UiPath", "RPA"],
  },
  {
    title: "E-Invoice Integration Plugin",
    description:
      "Implementation of an E-Invoice plugin integrated into an existing Sell/Trade system, enabling compliant electronic invoicing for end users.",
    tags: ["C#", ".NET", "SQL Server"],
  },
  {
    title: "Autocount eApproval Workflows Plugin",
    description:
      "Custom plugin built for the Autocount accounting system to enable eApproval workflows — allowing documents and transactions to be routed through configurable approval chains before posting.",
    tags: ["C#", ".NET", "SQL Server", "Autocount SDK"],
  },
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    role: "Application Executive",
    company: "Matrix Concepts Holding Berhad (Group Digital Transformation)",
    location: "Seremban, Negeri Sembilan",
    period: "March 2025 — Present",
    highlights: [
      "Design, build, and optimize business process automation and low-code applications using Microsoft Power Platform.",
      "Developed and deployed 5 end-to-end RPA solutions, implementing a custom unattended execution workaround that eliminated 5 paid unattended licenses.",
      "Converted legacy attended RPA workflows into fully unattended automations, reducing daily runtime from 45 minutes to 3 minutes.",
      "Designed and implemented a full-featured Stock Requisition System using Power Apps, Power Automate, and SharePoint.",
      "Collaborated with cross-functional stakeholders to analyze business processes and identify automation opportunities.",
    ],
  },
  {
    role: "Software Programmer cum Support",
    company: "Bright-Win Technology",
    location: "Cheras, Kuala Lumpur",
    period: "May 2023 — Feb 2025",
    highlights: [
      "Conducted daily debugging and maintenance of existing codebase to ensure optimal performance and reliability.",
      "Developed and maintained web applications using an in-house framework, adhering to coding standards and security practices.",
      "Innovated and implemented new features within applications to meet customer-specific business requirements.",
      "Implemented E-Invoice plugins for an existing Sell/Trade system.",
    ],
  },
];

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
}

export const education: Education[] = [
  {
    degree: "Bachelor of Computer Science (Software Engineering)",
    institution: "Multimedia University",
    location: "Cyberjaya, Malaysia",
    year: "August 2023",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Multimedia University",
    location: "Cyberjaya, Malaysia",
    year: "June 2020",
  },
];
