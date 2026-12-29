import type { Project } from '@/types'

const konstruktLogo = new URL('../../assets/Konstrukt_logo.png', import.meta.url).href

export const projects: Project[] = [
  {
    id: 'konstrukt',
    name: 'Konstrukt',
    logo: konstruktLogo,
    category: 'Application numérique',
    summary: 'Structurer et construire des projets numériques.',
    context:
      'Projet personnel consacré à la conception et à la construction de projets numériques.',
    description:
      'Konstrukt met l’accent sur la structuration d’une application, la collaboration et la mise en œuvre de fonctionnalités utiles.',
    approach:
      'Le travail s’articule autour d’une architecture modulaire, de l’expérience utilisateur et d’une progression itérative.',
    technologies: ['TypeScript', 'Développement Web', 'Architecture'],
    highlights: ['Architecture modulaire', 'Expérience utilisateur', 'Travail itératif'],
    accent: 'blue',
    featured: true,
  },
  {
    id: 'trainup',
    name: 'TrainUp',
    category: 'Projet sportif',
    summary: 'Un outil pensé pour accompagner la progression et l’organisation.',
    context: 'Projet sportif qui relie préparation, suivi et apprentissage.',
    description:
      'TrainUp vise à rendre la progression plus claire et plus régulière en réunissant préparation, suivi et apprentissage.',
    approach:
      'L’organisation et le suivi de progression sont abordés sous l’angle de l’expérience utilisateur.',
    technologies: ['Produit', 'Développement Web', 'Gestion de projet'],
    highlights: ['Organisation', 'Suivi de progression', 'Approche orientée utilisateur'],
    accent: 'red',
    featured: true,
  },
  {
    id: 'collarobotion',
    name: 'CollaRobotion',
    category: 'Robotique collaborative',
    context: 'Projet autour de la collaboration entre plusieurs acteurs.',
    summary: 'Exploration de la collaboration entre plusieurs acteurs.',
    description:
      'CollaRobotion explore la coordination, la prise de décision et la conception d’interactions entre systèmes.',
    approach:
      'Le projet met l’accent sur la collaboration, la conception logicielle et l’expérimentation.',
    technologies: ['Robotique', 'Conception', 'Travail en équipe'],
    highlights: ['Collaboration', 'Conception logicielle', 'Expérimentation'],
    accent: 'blue',
  },
]
