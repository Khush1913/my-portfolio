import { 
  Code2, Database, Layout, Server, Smartphone, 
  Terminal, MonitorPlay, Blocks, Cpu, Briefcase,
  GraduationCap, Award, Trophy, Star
} from 'lucide-react';
import React from 'react'; // added React to resolve jsx scope issues

export const personalInfo = {
  name: "Khush Pal Singh Shaktawat",
  role: "Full Stack Developer",
  tagline: "Building scalable web applications and AI-powered solutions with modern technologies.",
  email: "khushpalsinghshaktawat11@gmail.com",
  phone: "+91 6350547440",
  location: "Ajmer / Udaipur, Rajasthan, India",
  github: "https://github.com",
  linkedin: "https://linkedin.com/in/khushpal",
  about: [
    "I'm a highly motivated B.Tech Computer Science student at Government Engineering College, Ajmer, passionate about crafting responsive, user-centric applications and solving complex problems with clean code.",
    "With hands-on industry experience from internships and a proven track record of building impactful projects—from an AI-powered medical assistant to real-time communication apps—I bridge the gap between design and robust engineering.",
    "I thrive in collaborative environments and am constantly exploring modern web technologies, AI integrations, and optimal system architectures to deliver premium digital experiences."
  ],
  stats: [
    { label: "CGPA", value: "8.19" },
    { label: "Internships", value: "2+" },
    { label: "Projects", value: "5+" },
    { label: "Certifications", value: "3+" }
  ]
};

export const skills = {
  categories: [
    {
      title: "Programming Languages",
      icon: <Terminal className="w-5 h-5" />,
      items: [
        { name: "C / C++", level: 85 },
        { name: "JavaScript", level: 90 },
        { name: "Java", level: 75 },
        { name: "Python", level: 70 }
      ]
    },
    {
      title: "Frontend & Web",
      icon: <Layout className="w-5 h-5" />,
      items: [
        { name: "React.js", level: 85 },
        { name: "HTML5 / CSS3", level: 95 },
        { name: "Tailwind CSS", level: 80 },
        { name: "Figma (UI/UX)", level: 75 }
      ]
    },
    {
      title: "Backend & Database",
      icon: <Server className="w-5 h-5" />,
      items: [
        { name: "Node.js", level: 70 },
        { name: "MySQL", level: 75 },
        { name: "Firebase", level: 80 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <Blocks className="w-5 h-5" />,
      items: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 80 },
        { name: "Android Studio", level: 70 }
      ]
    }
  ]
};

export const experience = [
  {
    role: "Web Developer Intern",
    company: "Clumsy Designs",
    location: "Udaipur",
    period: "Jun 2025 – Jul 2025",
    description: [
      "Converted complex Figma designs into highly responsive, pixel-perfect web pages using modern front-end technologies.",
      "Implemented mobile-first strategies ensuring seamless compatibility across all device sizes.",
      "Optimized web performance and resolved critical front-end bugs, significantly improving loading speeds and user experience."
    ],
    icon: <MonitorPlay className="w-5 h-5 text-primary" />
  },
  {
    role: "Software Intern",
    company: "Wonder Cement Ltd.",
    location: "Udaipur",
    period: "Jun 2024 – Jul 2024",
    description: [
      "Acquired hands-on experience in a real-world enterprise software development environment.",
      "Followed agile SDLC practices across the complete project lifecycle from planning to deployment.",
      "Engineered comprehensive documentation, flowcharts, and structured, maintainable codebase for internal tools."
    ],
    icon: <Briefcase className="w-5 h-5 text-secondary" />
  }
];

export const projects = [
  {
    title: "ShenAI – AI Medical Assistant",
    category: "AI/ML",
    description: "An advanced medical web application providing detailed disease diagnostics and AI-powered fracture detection leveraging machine learning models on large-scale medical imaging datasets.",
    tech: ["React.js", "Python", "Machine Learning", "Medical AI", "Tailwind CSS"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    title: "MAD Chat – Classroom Hub",
    category: "Mobile App",
    description: "A real-time classroom communication application engineered with robust secure authentication, backend API integration, and an intuitive mobile-first Android interface.",
    tech: ["Android Studio", "Java", "JavaScript", "Firebase", "REST APIs"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    title: "E-Commerce Dashboard",
    category: "Web App",
    description: "Comprehensive admin dashboard for managing inventory, tracking sales metrics, and visualizing data trends with interactive charts.",
    tech: ["React.js", "Node.js", "MySQL", "Chart.js"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    featured: false
  }
];

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    school: "Government Engineering College, Ajmer",
    period: "2022 – 2026",
    score: "CGPA: 8.19",
    description: "Specializing in software engineering, algorithms, and full-stack web technologies. Active participant in coding competitions and technical hackathons.",
    icon: <GraduationCap className="w-6 h-6 text-primary" />
  },
  {
    degree: "Senior Secondary (Science)",
    school: "Cambridge Academy Sr. Sec. School, Amet",
    period: "Class of 2022",
    score: "Percentage: 68%",
    description: "Built a robust foundation in Mathematics, Physics, and analytical problem-solving methodologies.",
    icon: <Award className="w-6 h-6 text-secondary" />
  }
];

export const certifications = [
  {
    name: "WordPress Website Development",
    issuer: "Coursera",
    date: "May 2025",
    icon: <Layout className="w-5 h-5 text-primary" />
  },
  {
    name: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    date: "May 2025",
    icon: <Database className="w-5 h-5 text-secondary" />
  },
  {
    name: "Programming in C / C++",
    issuer: "Certification Authority",
    date: "Jun 2023",
    icon: <Code2 className="w-5 h-5 text-accent" />
  }
];

export const achievements = [
  {
    title: "Academic Excellence",
    description: "Consistently maintained top-tier academic performance with an 8.19/10 CGPA throughout engineering studies.",
    icon: <Trophy className="w-6 h-6 text-yellow-400" />
  },
  {
    title: "Enterprise Internship",
    description: "Successfully completed competitive internship at Wonder Cement Ltd., mastering enterprise SDLC.",
    icon: <Briefcase className="w-6 h-6 text-primary" />
  },
  {
    title: "AI Innovation",
    description: "Architected ShenAI, demonstrating capability to integrate complex ML models into scalable web applications.",
    icon: <Cpu className="w-6 h-6 text-secondary" />
  },
  {
    title: "Mobile Development",
    description: "Engineered robust real-time architecture for MAD Chat handling concurrent secure connections.",
    icon: <Smartphone className="w-6 h-6 text-accent" />
  }
];
