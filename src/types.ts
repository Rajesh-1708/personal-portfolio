export interface Skill {
  name: string;
  category: "Programming Languages" | "Frontend Technologies" | "Backend Technologies" | "Databases" | "Cloud & DevOps" | "Version Control & Tools" | "Payment & Integrations" | "Software Development";
  level: number; // Percentage 0 - 100
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  architecture: string;
  businessImpact: string;
  github?: string;
  demo?: string;
  highlightMetrics?: string;
  displayColor: string; // Tailwind gradient colors representation, e.g. "from-blue-600 to-cyan-500"
}

export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  solution: string;
  architecture: string;
  results: string[];
  metrics: {
    label: string;
    before: string;
    after: string;
    improvement: string;
  }[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
}

export interface EducationCertification {
  id: string;
  type: "education" | "certification";
  title: string;
  institution: string;
  year: string;
  link?: string;
  credentialId?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  relationship: string;
  content: string;
  linkedin?: string;
}
