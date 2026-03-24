export interface Skill {
  name: string;
  icon: string; // Lucide icon name
  category: "Languages" | "Frameworks" | "Tools";
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
  image?: string;
  category: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const personalInfo = {
  name: "Rojan Prajapati",
  role: "Front-end Developer",
  tagline: "React / Next.js Developer",
  email: "prajapati.rojan101@gmail.com",
  phone: "+977-9863643465",
  location: "Bhaktapur, Nepal",
  summary:
    "Creative, detail-oriented front-end developer with strong experience in building scalable, reusable UI components using React and TypeScript. Passionate about crafting intuitive and visually appealing user experiences.",
  resumeUrl: "/resume.pdf",
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/pjptrojan",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/rojan-prajapati-41047a278",
    icon: "Linkedin",
  },
  {
    name: "Email",
    url: "mailto:prajapati.rojan101@gmail.com",
    icon: "Mail",
  },
];


export const skills: Skill[] = [
  { name: "JavaScript", icon: "FileCode2", category: "Languages" },
  { name: "TypeScript", icon: "FileType", category: "Languages" },
  { name: "HTML5", icon: "Code2", category: "Languages" },
  { name: "CSS3", icon: "Palette", category: "Languages" },
  { name: "React.js", icon: "Atom", category: "Frameworks" },
  { name: "Next.js", icon: "Atom", category: "Frameworks" },
  { name: "Redux", icon: "Layers", category: "Frameworks" },
  { name: "React Query", icon: "Database", category: "Frameworks" },
  { name: "Tailwind CSS", icon: "Wind", category: "Frameworks" },
  { name: "REST APIs", icon: "Globe", category: "Tools" },
  { name: "Git", icon: "GitBranch", category: "Tools" },
  { name: "GitHub", icon: "Github", category: "Tools" },
];

export const experiences: Experience[] = [
  {
    company: "Outcode",
    role: "Software Engineer",
    period: "Nov 2023 – Present",
    description: [
      "Built reusable and high-performance React components for large-scale applications",
      "Leveraged TypeScript, Redux, and React Query for scalable state management",
      "Integrated REST APIs and implemented secure authentication systems",
      "Collaborated closely with designers and backend teams to ship features end-to-end",
      "Focused on code scalability, maintainability, and performance optimization",
    ],
  },
  {
    company: "CloudFactory",
    role: "Data Specialist",
    period: "2018 – 2023",
    description: [
      "Performed data processing, transcription, and analysis at scale",
      "Maintained high accuracy metrics consistently under tight deadlines",
      "Developed efficient workflows for complex data annotation tasks",
      "Contributed to quality assurance and team training initiatives",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "E-Commerce Dashboard",
    description:
      "A fully responsive admin dashboard with real-time analytics, order management, and user insights. Built with a focus on performance and clean UI.",
    techStack: ["React", "TypeScript", "Redux", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/rojanprajapati",
    live: "#",
    category: "Web App",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management tool with drag-and-drop boards, real-time updates, and team features. Inspired by tools like Trello and Notion.",
    techStack: ["React", "TypeScript", "React Query", "REST API"],
    github: "https://github.com/rojanprajapati",
    live: "#",
    category: "Web App",
  },
  {
    title: "Weather Forecast App",
    description:
      "A sleek weather application providing real-time forecasts, hourly breakdowns, and interactive maps with a beautiful gradient UI.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "OpenWeather API"],
    github: "https://github.com/rojanprajapati",
    category: "Web App",
  },
  {
    title: "Portfolio Website",
    description:
      "This very portfolio! A modern, responsive personal website showcasing projects, skills, and experience with smooth animations and dark mode.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/rojanprajapati",
    live: "#",
    category: "Website",
  },
];

export const navLinks = [
  { name: "Home", to: "hero" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Experience", to: "experience" },
  { name: "Projects", to: "projects" },
  { name: "Contact", to: "contact" },
];
