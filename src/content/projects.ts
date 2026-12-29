import type { Project } from '@/types'

const konstruktLogo = new URL('../../assets/Konstrukt_logo.png', import.meta.url).href
const trainUpLogo = new URL('../../assets/trainup_logo.png', import.meta.url).href
const collaRobotionLogo = new URL('../../assets/collarobotion_logo.png', import.meta.url).href

export const projects: Project[] = [
  {
    id: 'konstrukt',
    name: 'Konstrukt',
    logo: konstruktLogo,
    category: 'Plateforme B2B de gestion de chantier',
    type: 'Epitech Innovative Project',
    status: 'Projet en développement',
    summary:
      'Konstrukt est une plateforme de gestion de chantier destinée à centraliser planning, équipes, facturation, tableaux de bord et alertes météo.',
    context:
      'Projet professionnalisant développé en équipe dans le cadre de l’Epitech Innovative Project (mars 2026-2028).',
    description:
      'Notre objectif est de simplifier le quotidien des professionnels du bâtiment en regroupant les informations nécessaires au pilotage opérationnel.',
    approach:
      'Le produit est conçu autour d’une interface web React, d’une application mobile React Native et d’une API NestJS centralisant la logique métier.',
    problem:
      'Le planning, les équipes, l’avancement, les documents, la facturation, la météo et les indicateurs sont souvent dispersés entre plusieurs outils.',
    users: ['Chefs de chantier', 'Conducteurs de travaux', 'Directeurs travaux'],
    objectives: [
      'Centraliser les outils de chantier',
      'Automatiser certaines tâches répétitives',
      'Améliorer la visibilité sur l’avancement',
      'Faciliter la communication',
      'Renforcer l’anticipation',
    ],
    features: [
      'Planification des activités',
      'Tableaux de bord',
      'Gestion des équipes',
      'Documents et facturation',
    ],
    technologies: ['React', 'Vite', 'NestJS', 'React Native'],
    technologyGroups: [
      { title: 'Frontend Web', items: ['React', 'Vite'] },
      { title: 'Backend', items: ['NestJS'] },
      { title: 'Application mobile', items: ['React Native'] },
      {
        title: 'Études complémentaires',
        items: ['Prisma ORM', 'Docker', 'Stockage S3', 'API météo'],
      },
    ],
    architecture: [
      'Une interface Web React et une application React Native communiquent avec une API NestJS.',
      'La couche backend centralise la logique métier et les règles d’autorisation.',
      'Les services externes couvrent notamment les données météorologiques et le stockage documentaire.',
    ],
    roles: [
      {
        title: 'Chef de projet',
        items: [
          'Coordination de l’équipe',
          'Gestion du backlog',
          'Priorisation',
          'Suivi de l’avancement',
        ],
      },
      {
        title: 'Développeur backend',
        items: [
          'Développement NestJS',
          'Contributions ponctuelles au frontend',
          'Décisions techniques',
        ],
      },
      {
        title: 'Responsable infrastructure',
        items: [
          'Configuration des serveurs Epitech',
          'Préparation des environnements',
          'Déploiement',
        ],
      },
      {
        title: 'Responsable communication',
        items: [
          'Gestion Instagram et LinkedIn',
          'Création de publications',
          'Présentation du projet',
        ],
      },
    ],
    business: [
      'Analyse des besoins utilisateurs et étude du marché initial en France.',
      'Réflexion sur les coûts d’exploitation, les partenariats et le modèle économique.',
      'Une création de startup est envisagée, mais elle n’est pas présentée comme une société existante.',
    ],
    skills: [
      'Gestion de projet',
      'Architecture Web',
      'API REST',
      'Conception produit',
      'Infrastructure',
    ],
    highlights: ['React · NestJS', 'Gestion de chantier', 'Produit en développement'],
    accent: 'blue',
    featured: true,
  },
  {
    id: 'trainup',
    name: 'TrainUp',
    logo: trainUpLogo,
    category: 'Plateforme de gestion d’équipes de football',
    type: 'Application Web full-stack',
    summary:
      'TrainUp centralise les effectifs, les matchs, les statistiques et la préparation des entraînements avec un générateur assisté par intelligence artificielle.',
    context:
      'Projet sportif reliant mon expérience d’entraîneur à mes compétences en développement informatique.',
    description:
      'L’application accompagne les entraîneurs amateurs et semi-professionnels dans l’organisation quotidienne de leurs équipes.',
    approach:
      'Le projet sépare une application Next.js de type frontend d’une API REST Express reliée à MongoDB.',
    problem:
      'Les effectifs, convocations, matchs, statistiques et entraînements sont souvent dispersés entre Excel, WhatsApp, documents papier et plusieurs applications.',
    users: [
      'Entraîneurs amateurs',
      'Entraîneurs semi-professionnels',
      'Clubs',
      'Académies',
      'Écoles de football',
    ],
    objectives: [
      'Simplifier la gestion sportive d’un effectif',
      'Centraliser les informations',
      'Faciliter la planification',
      'Améliorer le suivi individuel',
      'Accompagner la préparation des séances',
    ],
    features: [
      'Gestion des équipes',
      'Profils et statistiques des joueurs',
      'Programmation des matchs',
      'Générateur de séances OpenAI',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Express', 'MongoDB', 'OpenAI'],
    technologyGroups: [
      {
        title: 'Frontend',
        items: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'NextAuth.js', 'Lucide React'],
      },
      { title: 'Backend', items: ['Node.js', 'Express.js', 'TypeScript'] },
      { title: 'Base de données', items: ['MongoDB', 'Mongoose'] },
      { title: 'Intelligence artificielle', items: ['OpenAI GPT-3.5-turbo'] },
      {
        title: 'Authentification et sécurité',
        items: ['JWT', 'NextAuth.js', 'bcrypt', 'Helmet', 'CORS', 'Joi'],
      },
    ],
    architecture: [
      'Next.js fournit l’interface, la navigation, les formulaires et la présentation des données.',
      'Une API REST Express organise les ressources par domaines métier : équipes, joueurs, matchs, événements, statistiques et séances.',
      'MongoDB stocke les données via Mongoose ; un service backend communique avec l’API OpenAI pour générer des séances.',
    ],
    roles: [
      {
        title: 'Développement full-stack',
        items: [
          'Conception des interfaces',
          'Développement de l’API REST',
          'Modélisation des données',
          'Intégration OpenAI',
        ],
      },
    ],
    business: [
      'Un modèle freemium a été étudié avec une version gratuite, un abonnement individuel premium et une offre destinée aux clubs.',
      'Ces hypothèses ne sont pas présentées comme des offres déjà commercialisées.',
    ],
    skills: [
      'Full-stack',
      'API REST',
      'MongoDB',
      'Authentification',
      'Intelligence artificielle',
      'Conception produit',
    ],
    highlights: ['Next.js · Express', 'MongoDB', 'Génération IA'],
    accent: 'red',
    featured: true,
  },
  {
    id: 'collarobotion',
    name: 'CollaRobotion',
    logo: collaRobotionLogo,
    category: 'Conception logicielle, simulation 2D et sécurité robotique',
    type: 'Projet universitaire réalisé en équipe',
    summary:
      'CollaRobotion est une application Java Swing permettant de modéliser un environnement de robotique collaborative et de visualiser dynamiquement les zones de sécurité.',
    context:
      'Projet universitaire mené en deux phases : conception UML avec Visual Paradigm, puis développement Java.',
    description:
      'L’application permet de placer des robots et des humains, d’éditer leurs caractéristiques, de détecter les collisions et de recalculer les zones de sécurité.',
    approach:
      'La phase initiale a porté exclusivement sur l’analyse, la modélisation UML et l’organisation de l’architecture avant l’implémentation.',
    problem:
      'Dans un environnement industriel, la collaboration entre humains et robots nécessite de visualiser les distances de sécurité en tenant compte des positions et des mouvements.',
    users: ['Étudiants', 'Équipe projet', 'Évaluateurs techniques'],
    objectives: [
      'Modéliser un environnement industriel en deux dimensions',
      'Visualiser les zones de sécurité',
      'Empêcher les placements invalides',
      'Préparer une architecture maintenable',
    ],
    features: [
      'Modélisation des pièces',
      'Édition des robots et humains',
      'Zones de sécurité dynamiques',
      'Annulation, rétablissement et export',
    ],
    technologies: ['UML', 'Visual Paradigm', 'Java 25', 'Swing', 'Maven', 'JUnit', 'JaCoCo'],
    technologyGroups: [
      { title: 'Conception', items: ['UML', 'Visual Paradigm'] },
      { title: 'Développement', items: ['Java 25', 'Java Swing'] },
      { title: 'Build', items: ['Apache Maven'] },
      { title: 'Tests', items: ['JUnit', 'JaCoCo'] },
      { title: 'CI/CD', items: ['GitLab CI/CD'] },
    ],
    architecture: [
      'Le projet sépare la logique métier de l’interface graphique.',
      'Le domaine métier est exposé à l’interface Swing à travers un contrôleur et des DTO immuables.',
      'Les services de calcul gèrent les zones de sécurité, tandis que le système d’historique prend en charge l’annulation et le rétablissement.',
    ],
    umlPhase: {
      title: 'De la conception à l’implémentation',
      tool: 'Visual Paradigm',
      description:
        'Avant le développement, nous avons analysé les besoins fonctionnels et modélisé les objets métier, leurs relations et les interactions du système.',
      work: [
        'Analyse des besoins fonctionnels',
        'Identification des responsabilités',
        'Modélisation des objets métier',
        'Organisation des composants',
        'Réflexion sur les dépendances',
        'Préparation de l’architecture',
      ],
    },
    roles: [
      {
        title: 'Conception et développement',
        items: [
          'Modélisation UML',
          'Conception orientée objet',
          'Développement Java',
          'Tests automatisés',
        ],
      },
    ],
    business: [
      'Le projet est une étude universitaire de simulation, et non un système certifié de sécurité industrielle.',
    ],
    skills: [
      'UML',
      'Conception orientée objet',
      'Java Swing',
      'JUnit',
      'Architecture logicielle',
      'Travail en équipe',
    ],
    highlights: ['UML · Visual Paradigm', 'Java · Swing', 'JUnit · JaCoCo'],
    accent: 'blue',
  },
]
