export interface PersonalProfile {
  name: string
  role: string
  location: string
  introduction: string
  interests: string[]
  sports: string[]
  email: string
  photo: string
  photoAlt: string
}

export interface Education {
  id: string
  institution: string
  logo?: string
  period: string
  title: string
  status: string
  description: string
  highlights: string[]
  accent: 'blue' | 'red'
}

export interface Certification {
  id: string
  title: string
  category: 'informatique' | 'football'
  logo?: string
  logoAlt?: string
  description?: string
}

export interface CertificationGroup {
  id: string
  title: string
  logo: string
  logoAlt: string
  certifications: Certification[]
}

export interface ProfessionalExperience {
  id: string
  company: string
  logo?: string
  period: string
  role: string
  team: string
  context: string
  missions: string[]
  achievements: string[]
  technologies: string[]
  skills: string[]
}

export interface FootballExperience {
  id: string
  organization: string
  logo: string
  period: string
  role: string
  category?: string
  level?: string
  description: string
  responsibilities: string[]
  highlights: string[]
}

export interface Project {
  id: string
  name: string
  logo?: string
  category: string
  type: string
  status?: string
  summary: string
  context: string
  description: string
  approach: string
  problem?: string
  users?: string[]
  objectives?: string[]
  features: string[]
  technologies: string[]
  technologyGroups?: { title: string; items: string[] }[]
  architecture?: string[]
  roles?: { title: string; items: string[] }[]
  business?: string[]
  skills?: string[]
  umlPhase?: {
    title: string
    tool: string
    description: string
    work: string[]
  }
  highlights: string[]
  gallery?: GalleryImage[]
  accent: 'blue' | 'red'
  featured?: boolean
}

export interface Skill {
  name: string
  category: 'technique' | 'humaine'
  detail: string
}

export interface Language {
  name: string
  level: string
  detail?: string
}

export interface SocialLink {
  label: string
  href: string
  external?: boolean
}

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
}
