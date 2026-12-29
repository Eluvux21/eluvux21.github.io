import type { PersonalProfile, SocialLink } from '@/types'

const personalPhoto = new URL('../../assets/photo_perso.jpeg', import.meta.url).href

export const profile: PersonalProfile = {
  name: 'Erwan Lepron',
  role: 'Étudiant en ingénierie logicielle, développeur et entraîneur de football',
  location: 'Paris, France',
  introduction:
    "Entre développement informatique et football, j'ai construit un parcours où la technique, le collectif et la transmission occupent une place essentielle.",
  email: 'erwan.lepron@epitech.eu',
  photo: personalPhoto,
  photoAlt: 'Portrait d’Erwan Lepron.',
  interests: [
    'Développement backend',
    'Conception logicielle',
    'Développement Web',
    'Architecture',
    'Infrastructure',
    'Gestion de projet',
    'Entrepreneuriat',
  ],
  sports: ['Course à pied', 'Canicross', 'Cani-VTT'],
}

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/erwan-lepron/', external: true },
]
