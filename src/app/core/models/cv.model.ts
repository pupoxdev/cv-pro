export interface Profile {
  name: string;
  location: string;
  phone: string;
  email: string;
  summary: string;
  title: string;
  linkedin?: string;
  github?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface CVData {
  profile: Profile;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: Education[];
}
