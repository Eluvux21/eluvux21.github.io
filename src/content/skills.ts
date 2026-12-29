import type { Language, Skill } from '@/types'

export const skills: Skill[] = [
  {
    name: 'Java et développement backend',
    category: 'technique',
    detail:
      'Développer et maintenir des applications Java au sein des équipes Commercialité, Pipe&Care et Navigation de Fnac Darty.',
  },
  {
    name: 'JavaScript et TypeScript',
    category: 'technique',
    detail: 'Utiliser TypeScript dans des projets numériques et concevoir des interfaces Web.',
  },
  {
    name: 'Node.js, Next.js et NestJS',
    category: 'technique',
    detail: 'Technologies abordées dans mon parcours de développement Web.',
  },
  {
    name: 'React',
    category: 'technique',
    detail: 'Connaissances en développement d’interfaces avec React.',
  },
  {
    name: 'API et intégrations Web',
    category: 'technique',
    detail:
      'Développer des fonctionnalités d’échanges et de vérification, dont une commande AJAX chez Fnac Darty.',
  },
  {
    name: 'Architecture logicielle',
    category: 'technique',
    detail:
      'Contribuer à la modularité d’applications et travailler avec des principes d’architecture hexagonale et de DDD.',
  },
  {
    name: 'Tests et qualité logicielle',
    category: 'technique',
    detail:
      'Créer des tests unitaires, faire évoluer des tests automatisés vers Playwright et corriger des problèmes signalés par SonarQube.',
  },
  {
    name: 'Git et travail d’équipe',
    category: 'technique',
    detail:
      'Utiliser Git et GitLab dans des équipes de développement et participer aux revues de code.',
  },
  {
    name: 'Observabilité',
    category: 'technique',
    detail:
      'Créer des tableaux de bord Datadog et suivre les performances et erreurs applicatives.',
  },
  {
    name: 'Travail d’équipe',
    category: 'humaine',
    detail:
      'Collaborer avec des équipes de développement et des staffs sportifs aux rôles complémentaires.',
  },
  {
    name: 'Gestion de projet',
    category: 'humaine',
    detail:
      'Organiser des ateliers associatifs, des saisons sportives et les activités de plusieurs équipes.',
  },
  {
    name: 'Autonomie',
    category: 'humaine',
    detail:
      'Prendre en charge une catégorie de jeunes et gérer seul la communication numérique du FC Villemoisson.',
  },
  {
    name: 'Adaptabilité',
    category: 'humaine',
    detail:
      'Évoluer du football loisir au niveau régional, puis poursuivre mon engagement sportif pendant ma mobilité au Québec.',
  },
  {
    name: 'Leadership',
    category: 'humaine',
    detail:
      'Assumer des responsabilités d’encadrement à 16 ans, puis diriger une association étudiante.',
  },
  {
    name: 'Méthode Agile',
    category: 'humaine',
    detail: 'Travailler dans des organisations utilisant Scrum et SAFe.',
  },
  {
    name: 'Pédagogie et transmission',
    category: 'humaine',
    detail:
      'Animer des ateliers de programmation et accompagner des jeunes joueurs et joueuses dans leur progression.',
  },
  {
    name: 'Communication',
    category: 'humaine',
    detail:
      'Créer des contenus pour les réseaux sociaux, échanger avec les familles et représenter Epitech lors d’événements.',
  },
]

export const languages: Language[] = [
  { name: 'Français', level: 'Natif' },
  {
    name: 'Anglais',
    level: 'B2',
    detail: 'Score TEPITECH : 890/990, équivalent TOEIC.',
  },
  { name: 'Espagnol', level: 'A2/B1' },
]
