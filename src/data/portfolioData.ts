export type SectionId = 'overview' | 'featured' | 'experience' | 'skills' | 'contact';

export type SkillCategoryKey = 'analytics' | 'tools' | 'soft';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  imageFit: 'contain' | 'cover';
  imageContainerBg: string;
  tags: string[];
  tagBgClass: string;
  overview: string;
  methodology: string[];
  deliverables: string[];
}

export interface ExperienceItem {
  role: string;
  badge: string;
  badgeTone: 'primary' | 'secondary';
  description: string;
  tabular?: boolean;
}

export interface EducationItem {
  period: string;
  periodTone: 'primary' | 'secondary';
  institution: string;
  degree: string;
}

export interface SkillCardItem {
  id: string;
  title: string;
  subtitle: string;
  iconKey:
    | 'excel'
    | 'apify'
    | 'sentiment'
    | 'python'
    | 'meta'
    | 'gtm'
    | 'figma'
    | 'drawio'
    | 'leadership'
    | 'initiative'
    | 'adaptability'
    | 'detail';
}

export const PORTFOLIO_IMAGES = {
  portrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrCqJ7pDfZTDxpEBCVBLXb-bVasR0aE9hga7loxg6B54mp4MoavmkwKvgnHlngZpYjI2PBQ4ehbP82c9nrScub4ecQ5oXIg192kal4W2d1oXS4WZQwTZ_X80zJ1Jo7U8p1ap8odPvduZr6CR9qUgKFWAzuzAAAh5cjX3KLemFq8cIuIM_L6QiRpsaKawNPMUmw8aDH8Y8Os2IBb_g2S6XGNe1JkPcE-AEi_LXtH73MOurzlkC13XSwEkSRSY',
  heroPaperBlue:
    'https://lh3.googleusercontent.com/aida/ALJJyrCSHUS3rYHHeMnUjCDJPGaBEkW6rb6SZB_LH-8of4ntz1ihU0Xa3-VxE-R7269Rjj6gXmPkjRJoyKvXhBF7YjtjpGNhJRC8gyyWN14Pmmy3Yr6lblRDKPpkgHNFcxvIJjx8TmMbUrt6iMIz6FGYAQNWpJykiuTbppQW7M5mfjIwhDyi4A7XuNYFheoTVdranryV5nvglrGq7TJPk1k96HOIdtP1R4o0Bp2Zcd4cdzqvZev703ULEzI8xuRPnPNV63IPRREy',
  malesMasak:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzGuTZz8vGX5NcRHf95cdAKA32HeNdhpZ9E8oqS8tqpA3mUmKMDF9SNn1krSg5O_VWg24HqkiqPUZ8V54mtH-YDiDveMqXBOLOEB6GFU5kTrSHrsOwX6We5sUKTsNuHAZN8q7zjY1jI4W3j4I86yj-X8KyUJComEqXz-2W4S_w7V1styrGmcbkezmzAx86ZAuQlLkAQry9_q_rRvwGZIrAgUNEC-sE-nty9j1XRoIHPEjmV4HPWGkVspIw',
  monkeyForest:
    'https://lh3.googleusercontent.com/aida/ALJJyrDnEOwElOJvhW2dx1yiLuQqvx6MkGEjpxmGmAQ45HGJ8QZTQkPGN7jCyC3c8QklboFgjNzYprJULSJRkJeGTvyWtu74grnoE7cK2dWmRkBJSOhQ-M8zPLq4KqfMdAJkElhXKOs5boIMSdowlAtmH0fEq0Vu9S5scJUnN0LcUJNOayXhOX-odm7BVnAJzZgw2xBdy7hj-GPytnasawMelXmrC_GolzZtTGPP1aM4vDKgi16_cyR-VrQfNh03',
};

export const DIRECTORY_ITEMS: { id: SectionId; label: string; index: string }[] = [
  { id: 'overview', label: 'Introduction & Focus', index: '01' },
  { id: 'featured', label: 'Featured Projects', index: '02' },
  { id: 'experience', label: 'Leadership & Education', index: '03' },
  { id: 'skills', label: 'Technical Toolkit', index: '04' },
  { id: 'contact', label: 'Direct Contact', index: '05' },
];

export const LANGUAGES = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'Near Native' },
  { name: 'Chinese', level: 'HSK 3' },
  { name: 'Japanese', level: 'JLPT N4' },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'malesmasak',
    title: 'MalesMasak — Gig Economy App',
    category: 'MARKETPLACE',
    summary:
      'Created a gig economy app featuring a personalised cooking service marketplace that connects dorm students with culinary students for convenient, tailored meals.',
    imageSrc: PORTFOLIO_IMAGES.malesMasak,
    imageAlt: 'MalesMasak — Gig Economy App logo',
    imageFit: 'contain',
    imageContainerBg: 'bg-light-surface-container-lowest',
    tags: ['Product Concept', 'Two-Sided Marketplace'],
    tagBgClass: 'bg-light-surface-container-lowest',
    overview:
      'MalesMasak bridges the everyday gap between busy university dorm residents seeking affordable, home-style meals and culinary arts students looking for flexible income and real kitchen practice.',
    methodology: [
      'Mapped dual-sided user journeys for student diners and student cooks using draw.io process flowcharts.',
      'Defined personalised meal preference matching, dietary filtering, and scheduled dorm delivery/pickup slots.',
      'Prototyped core booking, menu customization, and order tracking flows in Figma & Google Stitch.',
    ],
    deliverables: [
      'Two-sided marketplace product concept & value proposition',
      'User flow diagrams and wireframe prototype',
      'Unit economics & pricing tier spreadsheet model',
    ],
  },
  {
    id: 'monkey-forest',
    title: 'Sentiment Analysis — Monkey Forest, Bali',
    category: 'DATA ANALYTICS',
    summary:
      'Performed an extensive visitor review sentiment analysis of Monkey Forest, a major tourism attraction in Bali, applying text preprocessing and sentiment classification techniques.',
    imageSrc: PORTFOLIO_IMAGES.monkeyForest,
    imageAlt: 'Monkey Forest, Bali mossy stone statues',
    imageFit: 'cover',
    imageContainerBg: 'bg-light-surface-container-highest',
    tags: ['Text Preprocessing', 'Sentiment Analysis', 'Python'],
    tagBgClass: 'bg-light-surface-container',
    overview:
      'An end-to-end tourism review analytics study examining public visitor feedback on Sacred Monkey Forest Sanctuary in Ubud, Bali to surface recurring praise drivers and operational pain points.',
    methodology: [
      'Collected large-scale public visitor review datasets using structured Apify scrapers and exported to CSV/spreadsheets.',
      'Cleaned raw review text in Python: normalization, tokenization, stop-word removal, and noise filtering.',
      'Classified review polarity and grouped recurring themes (crowd management, wildlife interaction, ticketing, cleanliness).',
    ],
    deliverables: [
      'Preprocessed & labeled tourism review dataset',
      'Python sentiment classification script & summary metrics',
      'Actionable visitor experience insights report',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'PR Division, Follow Ups PIC — PIB College Student Association (HIMA)',
    badge: 'Present',
    badgeTone: 'primary',
    description:
      'Handle 30+ sponsor reach-outs for campus events and manage judges for Bizception, an online campus-led business competition.',
  },
  {
    role: 'Volunteer Leader — My Healthy Kidney (NGO)',
    badge: '2024 – 2025',
    badgeTone: 'secondary',
    tabular: true,
    description:
      'Led a volunteer community service team spreading awareness of hydration and kidney health to children in schools.',
  },
  {
    role: 'Freshman Team Leader — Campus Orientation',
    badge: 'Best in Orientation',
    badgeTone: 'secondary',
    description:
      'Led a freshman team through campus orientation challenges and earned the Best in Orientation award.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    period: 'Expected Nov 2030',
    periodTone: 'primary',
    institution: 'PIB College, Bali, Indonesia',
    degree: 'Bachelor of Applied Sciences in Business Technology and AI Innovation',
  },
  {
    period: 'Jul 2023 – Jul 2026',
    periodTone: 'secondary',
    institution: 'SMA CHIS Denpasar, Bali',
    degree: 'Senior High School Diploma',
  },
];

export const SKILL_TABS: {
  key: SkillCategoryKey;
  label: string;
  items: SkillCardItem[];
}[] = [
  {
    key: 'analytics',
    label: 'Data & Analytics',
    items: [
      {
        id: 'excel-sheets',
        title: 'Excel & Google Sheets',
        subtitle: 'Spreadsheet modeling and reporting',
        iconKey: 'excel',
      },
      {
        id: 'apify',
        title: 'Apify Scrapers',
        subtitle: 'Large-scale web data collection',
        iconKey: 'apify',
      },
      {
        id: 'sentiment',
        title: 'Text Preprocessing & Sentiment Analysis',
        subtitle: 'Review cleaning and polarity scoring',
        iconKey: 'sentiment',
      },
      {
        id: 'python',
        title: 'Basic Python',
        subtitle: 'Data scripting and automation',
        iconKey: 'python',
      },
    ],
  },
  {
    key: 'tools',
    label: 'Business & Design',
    items: [
      {
        id: 'meta',
        title: 'Meta Business Manager',
        subtitle: 'Campaign and page operations',
        iconKey: 'meta',
      },
      {
        id: 'gtm',
        title: 'Google Tag Manager',
        subtitle: 'Event tracking and analytics tags',
        iconKey: 'gtm',
      },
      {
        id: 'figma-stitch',
        title: 'Figma & Google Stitch',
        subtitle: 'Interface wireframing and prototyping',
        iconKey: 'figma',
      },
      {
        id: 'drawio',
        title: 'draw.io',
        subtitle: 'System and process flowcharts',
        iconKey: 'drawio',
      },
    ],
  },
  {
    key: 'soft',
    label: 'Soft Skills',
    items: [
      {
        id: 'leadership',
        title: 'Leadership',
        subtitle: 'Led NGO volunteer and orientation teams',
        iconKey: 'leadership',
      },
      {
        id: 'initiative',
        title: 'Initiative & Active Learning',
        subtitle: 'Self-driven exploration of AI and scraping',
        iconKey: 'initiative',
      },
      {
        id: 'adaptability',
        title: 'Adaptability',
        subtitle: 'Cross-cultural communication in 4 languages',
        iconKey: 'adaptability',
      },
      {
        id: 'attention-to-detail',
        title: 'Attention to Detail',
        subtitle: 'Structured sponsor follow-ups and data prep',
        iconKey: 'detail',
      },
    ],
  },
];
