import type { FootballExperience } from '@/types'

const villemoissonLogo = new URL('../../assets/logo_fc_villemoisson.png', import.meta.url).href
const fleuryLogo = new URL('../../assets/Logo_FC_Fleury_91.svg.webp', import.meta.url).href
const cfiqLogo = new URL('../../assets/CFIQ_logo.avif', import.meta.url).href
const districtEssonneLogo = new URL('../../assets/district_91_essonne.png', import.meta.url).href

export const footballExperiences: FootballExperience[] = [
  {
    id: 'villemoisson-joueur',
    organization: 'FC Villemoisson',
    logo: villemoissonLogo,
    period: 'U6 à U12',
    role: 'Gardien de but',
    category: 'Football loisir',
    description:
      'Mes premières années de football se sont déroulées au FC Villemoisson, où j’ai joué gardien de but dans le club de football loisir de ma ville.',
    responsibilities: [],
    highlights: [],
  },
  {
    id: 'fleury-joueur',
    organization: 'FC Fleury 91',
    logo: fleuryLogo,
    period: 'U13 à U17',
    role: 'Gardien de but',
    category: 'Football de compétition',
    level: 'Régional 1',
    description:
      'En rejoignant le FC Fleury 91, l’un des meilleurs clubs d’Île-de-France, j’ai changé de dimension et évolué au plus haut niveau régional. J’y ai joué gardien de but des catégories U13 à U17.',
    responsibilities: [],
    highlights: [
      'Découvrir les exigences du football de compétition à haut niveau et l’investissement qu’il demande.',
      'Gérer la pression, communiquer avec mes coéquipiers et décider rapidement pour le collectif.',
    ],
  },
  {
    id: 'selection-essonne-futsal',
    organization: 'Sélection de l’Essonne',
    logo: districtEssonneLogo,
    period: 'U15 et U16',
    role: 'Convoqué en sélection départementale',
    category: 'Futsal',
    description:
      'En parallèle de mon rôle de gardien au FC Fleury 91, j’ai été convoqué pendant deux ans à tous les rassemblements de la sélection de l’Essonne de futsal. Je découvrais alors cette discipline, que je n’avais jamais pratiquée auparavant. J’ai su m’imposer dans les buts face à des gardiens qui jouaient déjà au futsal en club et représenter le District 91 lors de confrontations entre départements.',
    responsibilities: [],
    highlights: [],
  },
  {
    id: 'villemoisson-encadrement',
    organization: 'FC Villemoisson',
    logo: villemoissonLogo,
    period: 'Trois saisons',
    role: 'Entraîneur principal',
    category: 'U6/U7, puis U14 et U16',
    level: 'Départementale 4 pour les équipes U14 et U16',
    description:
      'J’ai commencé à entraîner à 16 ans. Dès ma première saison, j’étais responsable de la catégorie U6/U7, qui regroupait une vingtaine d’enfants de 5 à 6 ans. Lors de ma première saison, j’ai également lancé et encadré les entraînements spécifiques pour les gardiens des catégories U8 à U13, une initiative qui n’existait pas encore au sein du club. Suite à cette première saison, avec mon meilleur ami qui est devenu mon entraîneur adjoint, nous avons créé des équipes U14 puis U16 la saison suivante afin que les jeunes puissent continuer à jouer dans leur club.',
    responsibilities: [
      'Concevoir et animer les entraînements, puis assurer le coaching pendant les matchs.',
      'Gérer les convocations, les déplacements, les équipements et les échanges avec les familles.',
      'Suivre la progression individuelle des joueurs et veiller à la cohésion du groupe.',
      'Créer et développer les entraînements spécifiques des gardiens au FC Villemoisson, en accompagnant l’ensemble des jeunes gardiens du club.'
    ],
    highlights: [
      'Accompagner pendant deux saisons la progression d’un joueur qui a ensuite rejoint un club de Départementale 1, soit un passage de D4 à D1 en deux saisons.',
      'Aider un jeune venant du rugby à découvrir le football et à trouver sa place dans l’équipe. Il a rapidement su s’adapter et progresser, devenant un joueur clé de l’équipe.',
      'Construire un cadre qui favorise la progression, la confiance et le plaisir de jouer.',
    ],
  },
  {
    id: 'villemoisson-communication',
    organization: 'FC Villemoisson',
    logo: villemoissonLogo,
    period: 'En parallèle de l’encadrement',
    role: 'Responsable communication',
    category: 'Instagram et TikTok',
    description:
      'En plus de l’encadrement sportif, je gérais les comptes Instagram et TikTok du club. J’ai notamment proposé son lancement sur TikTok et contribué à rendre ses activités plus visibles.',
    responsibilities: [
      'Préparer les calendriers des matchs du week-end et publier les résultats.',
      'Sélectionner les photos, rédiger les descriptions et intégrer les retours des entraîneurs.',
      'Créer des vidéos et des réels, notamment autour du passage du terrain stabilisé au terrain synthétique.',
    ],
    highlights: [
      'Découvrir le fonctionnement d’un club au-delà du terrain.',
      'Développer une pratique autonome de la communication digitale et de la création de contenus.',
    ],
  },
  {
    id: 'fleury-entraineur-adjoint',
    organization: 'FC Fleury 91 Féminines',
    logo: fleuryLogo,
    period: 'Après trois saisons au FC Villemoisson',
    role: 'Entraîneur adjoint',
    category: 'U18F Régional 1 et Régional 2',
    level: 'Encadrement d’équipes féminines au niveau régional',
    description:
      'Après trois saisons au FC Villemoisson, j’ai rejoint le FC Fleury 91, un club professionnel, pour intégrer l’encadrement de ses équipes féminines U18 évoluant en Régional 1 et Régional 2. Le passage d’un environnement départemental à un cadre régional plus structuré m’a permis de travailler avec un staff et d’approfondir l’accompagnement individuel.',
    responsibilities: [
      'Pour les U18F R2, prendre une part importante à l’organisation matérielle des rencontres : équipements, maillots, vestiaires, déplacements.',
      'Échanger et débattre avec l’entraîneur principal sur les situations de match et les ajustements tactiques.',
      'Accompagner les joueuses pendant les séances et apporter des corrections techniques individuelles.',
    ],
    highlights: [
      'Passer d’un environnement amateur départemental à un cadre régional plus structuré et spécialisé.',
    ],
  },
  {
    id: 'fleury-entraineur-gardiennes',
    organization: 'FC Fleury 91 Féminines',
    logo: fleuryLogo,
    period: 'Gardiennes U16, U17 et U18',
    role: 'Entraîneur spécifique des gardiennes',
    category: 'Football féminin',
    description:
      'En parallèle de mon rôle auprès des U18F, je concevais et animais moi-même les séances spécifiques des gardiennes U16 à U18.',
    responsibilities: [
      'Préparer des exercices techniques adaptés aux besoins de chaque gardienne.',
      'Animer les séances et suivre la progression individuelle.',
      'Accompagner les gardiennes dans la préparation mentale et créer une relation de confiance.',
    ],
    highlights: [
      'Développer une approche individualisée de l’accompagnement sportif.',
      'Adapter la communication aux exigences techniques et mentales du poste.',
    ],
  },
  {
    id: 'cfiq-u11f',
    organization: 'CF International de Québec',
    logo: cfiqLogo,
    period: 'Saison 2026-2027',
    role: 'Entraîneur adjoint',
    category: 'U11F D2',
    description:
      'Pendant mon année universitaire au Québec, j’ai poursuivi mon engagement dans le football en rejoignant le CF International de Québec.',
    responsibilities: [
      'Participer à la préparation et à l’animation des séances d’entraînement.',
      'Échanger et débattre avec l’entraîneure principale sur les choix techniques et les situations de jeu.',
      'Accompagner les joueuses dans leur progression et leur apporter des retours pendant les séances.',
    ],
    highlights: [
      'Poursuivre mon engagement dans le football dans le cadre de ma mobilité universitaire au Québec.',
    ],
  },
]
