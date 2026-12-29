import type { Certification, CertificationGroup, Education } from '@/types'

export const epitechLogo = new URL('../../assets/logo_epitech.webp', import.meta.url).href
export const universiteLavalLogo = new URL(
  '../../assets/logo_universite_laval.png',
  import.meta.url,
).href
const ibmLogo = new URL('../../assets/IBM.png', import.meta.url).href
const fffLogo = new URL('../../assets/FFF.webp', import.meta.url).href

export const education: Education[] = [
  {
    id: 'epitech',
    institution: 'EPITECH PARIS',
    logo: epitechLogo,
    period: '2023 - 2028',
    title:
      'Titre RNCP niveau 7 Expert en ingénierie logicielle visé par le Ministère de l’enseignement du supérieur et de la recherche (BAC +5)',
    status: 'Diplôme en préparation',
    description:
      'Une formation centrée sur l’apprentissage par projets, le travail en équipe et l’autonomie.',
    highlights: [
      'Apprentissage par projets',
      'Travail en équipe',
      'Autonomie',
      'Développement logiciel',
      'Gestion de projet',
    ],
    accent: 'blue',
  },
  {
    id: 'universite-laval',
    institution: 'UNIVERSITÉ LAVAL',
    logo: universiteLavalLogo,
    period: '2026 - 2027',
    title: 'Certificat en informatique et technologie de l’information',
    status: 'Formation en cours',
    description:
      'Une année de mobilité universitaire au Québec, avec de nouvelles méthodes de travail et une forte dimension collaborative.',
    highlights: [
      'Expérience internationale',
      'Adaptation',
      'Nouvelles méthodes de travail',
      'Collaboration',
    ],
    accent: 'red',
  },
]

export const certifications: Certification[] = [
  {
    id: 'ibm-ai',
    title: 'Artificial Intelligence Fundamentals',
    category: 'informatique',
    logo: ibmLogo,
    logoAlt: 'Logo IBM',
  },
  {
    id: 'ibm-security',
    title: 'Cybersecurity Fundamentals',
    category: 'informatique',
    logo: ibmLogo,
    logoAlt: 'Logo IBM',
  },
  {
    id: 'cfi-u14-u19',
    title: 'Certificat Fédéral Initiateur U14/U19 - Certifié',
    category: 'football',
    logo: fffLogo,
    logoAlt: 'Logo de la Fédération française de football',
  },
  {
    id: 'cfi-u10-u13',
    title: 'Certificat Fédéral Initiateur U10/U13 - Certifié',
    category: 'football',
    logo: fffLogo,
    logoAlt: 'Logo de la Fédération française de football',
  },
]

export const certificationGroups: CertificationGroup[] = [
  {
    id: 'ibm',
    title: 'IBM Certifications',
    logo: ibmLogo,
    logoAlt: 'Logo IBM',
    certifications: certifications.filter(
      (certification) => certification.category === 'informatique',
    ),
  },
  {
    id: 'fff',
    title: 'Fédération Française de Football',
    logo: fffLogo,
    logoAlt: 'Logo de la Fédération française de football',
    certifications: certifications.filter((certification) => certification.category === 'football'),
  },
]
