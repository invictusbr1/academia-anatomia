export type ModalityCategory = 'todos' | 'treinos' | 'escola';

export interface GymModality {
  id: string;
  name: string;
  category: Exclude<ModalityCategory, 'todos'>;
  badge: string;
  description: string;
  iconKey: 'dumbbell' | 'users' | 'flame' | 'graduation' | 'award' | 'trophy';
}

export interface GalleryCard {
  id: string;
  src: string;
  tag: string;
  title: string;
  caption: string;
  alt: string;
  span: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GYM = {
  name: 'Academia Anatomia',
  slogan: '27 anos promovendo saúde e qualidade de vida',
  motto: 'Fazendo sempre o melhor por você!',
  topBarText:
    '🎄 Especial de Natal · 27 Anos de Academia Anatomia · Mantiquira (ao lado da Drogaria Pacheco), Xerém - RJ',
  whatsappNumber: '5521987714959',
  whatsappDisplay: '(21) 98771-4959',
  instagramHandle: '@academiaanatomia',
  instagramUrl: 'https://www.instagram.com/academiaanatomia/',
  locationShort: 'Mantiquira · Xerém, Duque de Caxias - RJ',
  address: 'Mantiquira · Ao lado da Drogaria Pacheco · Xerém, Duque de Caxias - RJ',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Academia+Anatomia+Mantiquira+Drogaria+Pacheco+Xerem+Duque+de+Caxias+RJ',
  followersBadge: '+8,8 mil seguidores no Instagram',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Conheci a Academia Anatomia pelo site e gostaria de saber sobre planos, horários e aulas coletivas gratuitas.';
  return `https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}

export const STATS = [
  { value: '27', suffix: 'anos', label: 'Promovendo saúde e qualidade de vida' },
  { value: '+8,8', suffix: 'mil', label: 'Seguidores na comunidade @academiaanatomia' },
  { value: '4º', suffix: 'ed.', label: 'Seminário do Exercício Físico realizado' },
] as const;

export const MARQUEE_ROW_1 = [
  '27 ANOS DE HISTÓRIA',
  'ACADEMIA ESCOLA',
  'AULAS COLETIVAS GRATUITAS',
  'KARATÊ',
  'MUSCULAÇÃO & PERFORMANCE',
  'MANTIQUIRA · XERÉM, RJ',
] as const;

export const MARQUEE_ROW_2 = [
  '🎄 ESPECIAL DE NATAL & FIM DE ANO',
  'FAZENDO SEMPRE O MELHOR POR VOCÊ!',
  '4º SEMINÁRIO DO EXERCÍCIO FÍSICO',
  'RESULTADOS REAIS DE ALUNOS',
  'AO LADO DA DROGARIA PACHECO',
] as const;

export const MODALITIES: readonly GymModality[] = [
  {
    id: 'musculacao',
    name: 'Musculação & Condicionamento',
    category: 'treinos',
    badge: 'Treino orientado',
    description:
      'Estrutura completa para hipertrofia, emagrecimento, fortalecimento e qualidade de vida, com acompanhamento próximo de quem atua há 27 anos.',
    iconKey: 'dumbbell',
  },
  {
    id: 'coletivas',
    name: 'Aulas Coletivas Gratuitas',
    category: 'treinos',
    badge: 'Incluso para alunos',
    description:
      'Aulas em grupo cheias de energia para acelerar resultados, motivar sua rotina e transformar o treino no melhor momento do dia.',
    iconKey: 'users',
  },
  {
    id: 'karate',
    name: 'Karatê',
    category: 'treinos',
    badge: 'Disciplina & Técnica',
    description:
      'Arte marcial tradicional que desenvolve foco, coordenação, condicionamento físico e autoconfiança em todas as idades.',
    iconKey: 'flame',
  },
  {
    id: 'academia-escola',
    name: 'Academia Escola',
    category: 'escola',
    badge: 'Diferencial oficial',
    description:
      'Metodologia séria, atualização constante e compromisso real com a boa prática do exercício físico em Xerém.',
    iconKey: 'graduation',
  },
  {
    id: 'seminarios',
    name: 'Seminários do Exercício Físico',
    category: 'escola',
    badge: '4 edições realizadas',
    description:
      'Eventos próprios que unem ciência, prática e profissionais da área — já são 4 edições fortalecendo a comunidade fitness.',
    iconKey: 'award',
  },
  {
    id: 'resultados',
    name: 'Comunidade & Resultados',
    category: 'escola',
    badge: '27 anos de confiança',
    description:
      'Gerações de alunos em Mantiquira e Xerém celebrando saúde, superação, eventos especiais e prêmios ao longo do ano.',
    iconKey: 'trophy',
  },
] as const;

export const GALLERY_CARDS: readonly GalleryCard[] = [
  {
    id: 'estrutura',
    src: './fotos/hero-academia.jpg',
    tag: 'Estrutura Moderna',
    title: 'Ambiente preparado para a sua evolução',
    caption: 'Equipamentos organizados, clima motivador e atenção técnica de Academia Escola.',
    alt: 'Interior moderno de academia com musculação e iluminação laranja acolhedora',
    span: 'lg:col-span-12',
  },
  {
    id: 'coletivas',
    src: './fotos/coletivas-treino.jpg',
    tag: 'Coletivas Gratuitas',
    title: 'Treinar em grupo multiplica a energia',
    caption: 'Aulas coletivas gratuitas para manter a constância e a alegria em movimento.',
    alt: 'Alunos sorridentes em aula coletiva vibrante dentro de academia moderna',
    span: 'lg:col-span-6',
  },
  {
    id: 'karate',
    src: './fotos/karate-treino.jpg',
    tag: 'Karatê',
    title: 'Foco, respeito e condicionamento',
    caption: 'Aulas de Karatê desenvolvendo corpo e mente com disciplina e técnica.',
    alt: 'Treino de Karatê em tatame moderno com kimono branco e iluminação quente',
    span: 'lg:col-span-6',
  },
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Onde fica localizada a Academia Anatomia?',
    answer:
      'Estamos em Mantiquira, ao lado da Drogaria Pacheco — Xerém, Duque de Caxias - RJ. Você pode abrir a rota clicando no botão do Google Maps aqui na página.',
  },
  {
    question: 'Como saber os valores dos planos e promoções de Natal?',
    answer:
      'Chame diretamente no nosso WhatsApp (21) 98771-4959 ou use o montador de consulta aqui do site. Nossa equipe envia na hora os planos atualizados e condições especiais de fim de ano.',
  },
  {
    question: 'As aulas coletivas são realmente gratuitas para alunos?',
    answer:
      'Sim! As Coletivas Gratuitas são um dos grandes destaques da Academia Anatomia. Consulte a grade de horários da semana pelo WhatsApp (21) 98771-4959.',
  },
  {
    question: 'Como funciona o Karatê e a matrícula para iniciantes?',
    answer:
      'Recebemos desde iniciantes até praticantes experientes, com orientação próxima de Academia Escola. Fale com nossa equipe no WhatsApp para conhecer os dias, horários e agendar sua visita.',
  },
] as const;
