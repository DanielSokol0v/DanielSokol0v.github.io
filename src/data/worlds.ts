import type { Lang } from '../i18n/translations';

export interface Theme {
  bg: string;
  text: string;
  muted: string;
  accent: string;
  deco: string; // фоновый узор (CSS-градиенты)
  font: string; // шрифт заголовков
  weight: number; // жирность заголовков
}

// Шрифты проектов (подключены в Layout.astro). Если в шрифте нет русских букв, браузер берёт их из следующего в списке.
const FONT = {
  fantasy: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
  kids: "'Nunito', 'Trebuchet MS', 'Segoe UI', sans-serif",
  fun: "'Bangers', 'Arial Black', Impact, sans-serif",
  bubbles: "'Fredoka', 'Nunito', 'Trebuchet MS', sans-serif",
  boss: "'Bangers', 'Arial Black', Impact, sans-serif",
  fruits: "'Chewy', 'Nunito', 'Trebuchet MS', sans-serif",
  lumi: "'Comfortaa', 'Nunito', 'Trebuchet MS', sans-serif",
  personal: "'Cormorant Garamond', Georgia, serif",
  freelance: "'Manrope', 'Segoe UI', sans-serif",
};

const BASE = { text: '#e8e6ef', muted: '#a0a5b8', deco: 'none' };

// Тёмная палитра сайта: фон почти одинаковый, у каждого мира свой акцент и шрифт
export const themes = {
  fantasy: { ...BASE, bg: '#12151d', accent: '#c9a27a', font: FONT.fantasy, weight: 500 },
  kids: { ...BASE, bg: '#161a26', accent: '#ffb36b', font: FONT.kids, weight: 800 },
  fun: { ...BASE, bg: '#151829', accent: '#ffc247', font: FONT.fun, weight: 400 },
  bubbles: { ...BASE, bg: '#141a28', accent: '#ff5c9a', font: FONT.bubbles, weight: 700 },
  boss: { ...BASE, bg: '#171521', accent: '#e5484d', font: FONT.boss, weight: 400 },
  fruits: { ...BASE, bg: '#141c22', accent: '#a3e05c', font: FONT.fruits, weight: 400 },
  lumi: { ...BASE, bg: '#101a26', accent: '#ffd479', font: FONT.lumi, weight: 700 },
  personal: { ...BASE, bg: '#131a1e', accent: '#7fc8a0', font: FONT.personal, weight: 500 },
  freelance: { ...BASE, bg: '#151a24', accent: '#6fb1ff', font: FONT.freelance, weight: 800 },
} satisfies Record<string, Theme>;

export type ThemeKey = keyof typeof themes;

export interface WorldText {
  title: string;
  kind: string;
  summary: string; // короткий текст на полосе
  details: string; // запасной текст в окне, если нет блока «О проекте»
  about?: string; // «О проекте»
  roleIntro?: string; // строка перед списком ролей
  role?: string[]; // «Моя роль» списком
  roleNote?: string; // строка после списка ролей
}

export interface World {
  id: string; // используется в ссылке, например /ru/#bubbleee
  theme: ThemeKey;
  group: 'worlds' | 'strips'; // worlds: ряд из трёх панелей, strips: широкие полосы
  link?: string; // ссылка на канал (одинаковая для всех языков)
    projects?: string[]; // для панелей: id проектов внутри
  text: Record<Lang, WorldText>;
}

export const worldsUi: Record<
  Lang,
  {
    more: string;
    close: string;
    mediaPlaceholder: string;
    aboutTitle: string;
    roleTitle: string;
    channel: string;
  }
> = {
  ru: {
    more: 'Подробнее',
    close: 'Закрыть',
    mediaPlaceholder: 'Здесь появятся рендеры и видео',
    aboutTitle: 'О проекте',
    roleTitle: 'Моя роль',
    channel: 'Открыть канал на YouTube',
  },
  en: {
    more: 'Learn more',
    close: 'Close',
    mediaPlaceholder: 'Renders and videos will appear here',
    aboutTitle: 'About the project',
    roleTitle: 'My role',
    channel: 'Open YouTube channel',
  },
};

const babyAboutRu =
  'Серия ярких музыкальных и сенсорных видео для малышей. Проект сочетает красочную 3D-анимацию, музыкальное сопровождение, забавных персонажей и простые повторяющиеся движения.';
const babyAboutEn =
  'A series of bright musical and sensory videos for babies. The project combines colorful 3D animation, music, funny characters and simple repeating movements.';
const babyRoleRu = [
  'Настройка освещения 3D-сцен.',
  'Подготовка и настройка рендера.',
  'Работа с визуальными эффектами при необходимости.',
];
const babyRoleEn = [
  'Setting up lighting for 3D scenes.',
  'Preparing and configuring the render.',
  'Working on visual effects when needed.',
];

// Тексты миров-панелей и разделов «Личные» и «Фриланс» пока ВРЕМЕННЫЕ.
export const worlds: World[] = [
  // ---------- Ряд миров ----------
  {
    id: 'dark-fantasy',
    theme: 'fantasy',
    group: 'worlds',
    text: {
      ru: {
        title: 'Dark Fantasy',
        kind: 'Окружения / свет',
        summary: 'Временный текст: мрачные миры, туман и кинематографичный свет.',
        details: 'Временный текст. Здесь будет подробное описание мира и работ в нём.',
      },
      en: {
        title: 'Dark Fantasy',
        kind: 'Environments / Lighting',
        summary: 'Placeholder text: gloomy worlds, fog and cinematic light.',
        details: 'Placeholder text. A detailed description of this world and its works will go here.',
      },
    },
  },
  {
    id: 'kids-world',
    theme: 'kids',
    group: 'worlds',
        projects: ['bubbleee', 'funky-fruits', 'lumi'],
    text: {
      ru: {
        title: 'Детский мир',
        kind: 'Детский контент',
        summary: 'Временный текст: яркие, добрые и понятные малышам истории.',
        details: 'Временный текст. Здесь будет подробное описание мира и работ в нём.',
      },
      en: {
        title: 'Kids',
        kind: "Children's content",
        summary: 'Placeholder text: bright, kind stories that little ones understand.',
        details: 'Placeholder text. A detailed description of this world and its works will go here.',
      },
    },
  },
  {
    id: 'entertainment',
    theme: 'fun',
    group: 'worlds',
    text: {
      ru: {
        title: 'Развлекательный',
        kind: 'Развлекательный контент',
        summary: 'Временный текст: динамичные ролики, эффекты и характер.',
        details: 'Временный текст. Здесь будет подробное описание мира и работ в нём.',
      },
      en: {
        title: 'Entertainment',
        kind: 'Entertainment content',
        summary: 'Placeholder text: dynamic videos, effects and personality.',
        details: 'Placeholder text. A detailed description of this world and its works will go here.',
      },
    },
  },

  // ---------- Полосы ----------
  {
    id: 'bubbleee',
    theme: 'bubbles',
    group: 'strips',
    link: 'https://www.youtube.com/@BubbleeeePortugu%C3%AAs1',
    text: {
      ru: {
        title: 'Bubbleee',
        kind: 'Детская анимация',
        summary: 'Детские песни, музыкальные истории и 3D-анимация.',
        details: '',
        about:
          'YouTube-проект с детскими песнями, музыкальными историями и 3D-анимацией. Видео включают красочные локации, персонажей, игровые ситуации и тематические приключения.',
        role: [
          'Постановка 3D-сцен на основе референсов и концепций арт-директора.',
          'Создание лейаутов, раскадровка сцен и подготовка задач для аниматоров.',
          'Работа с камерой, композицией, освещением и рендером.',
          'Настройка физических симуляций, динамики объектов, воды и визуальных эффектов.',
          'Композитинг и подготовка финальных рендеров.',
          'Создание простых ригов и моделирование объектов при необходимости.',
        ],
      },
      en: {
        title: 'Bubbleee',
        kind: "Children's animation",
        summary: "Children's songs, musical stories and 3D animation.",
        details: '',
        about:
          "A YouTube project with children's songs, musical stories and 3D animation. The videos feature colorful locations, characters, play situations and themed adventures.",
        role: [
          "Staging 3D scenes based on references and the art director's concepts.",
          'Creating layouts, storyboarding scenes and preparing tasks for animators.',
          'Working with camera, composition, lighting and rendering.',
          'Setting up physics simulations, object dynamics, water and visual effects.',
          'Compositing and preparing final renders.',
          'Building simple rigs and modeling objects when needed.',
        ],
      },
    },
  },
  {
    id: 'animaboss',
    theme: 'boss',
    group: 'strips',
    link: 'https://www.youtube.com/@AnimaBoss',
    text: {
      ru: {
        title: 'AnimaBoss',
        kind: 'Развлекательная анимация',
        summary: 'Авторские анимационные ролики: от идеи и сценария до готового результата.',
        details: '',
        about:
          'Развлекательный YouTube-проект с авторскими анимационными роликами. Производство видео от идеи и сценария до готового результата.',
        roleIntro: 'Полный цикл производства роликов под ключ:',
        role: [
          'Разработка идей и сценариев.',
          'Подбор и подготовка 3D-моделей и локаций.',
          'Создание ригов при необходимости.',
          'Анимация персонажей и объектов.',
          'Постановка сцен, освещение и визуальные эффекты.',
          'Монтаж, звуковое оформление и цветокоррекция.',
          'Создание обложек для видео.',
        ],
        roleNote:
          'Основной акцент — самостоятельное производство готовых роликов в короткие сроки (обычно 3–5 дней).',
      },
      en: {
        title: 'AnimaBoss',
        kind: 'Entertainment animation',
        summary: 'Original animated videos, from idea and script to the finished result.',
        details: '',
        about:
          'An entertainment YouTube project with original animated videos. Production from the idea and script to the finished video.',
        roleIntro: 'Full production cycle, turnkey:',
        role: [
          'Developing ideas and scripts.',
          'Selecting and preparing 3D models and locations.',
          'Creating rigs when needed.',
          'Animating characters and objects.',
          'Staging scenes, lighting and visual effects.',
          'Editing, sound design and color correction.',
          'Creating video covers.',
        ],
        roleNote:
          'The main focus is producing finished videos independently in a short time (usually 3–5 days).',
      },
    },
  },
  {
    id: 'funky-fruits',
    theme: 'fruits',
    group: 'strips',
    link: 'https://www.youtube.com/channel/UCKoFrpdnmKgbA07GC88bR2Q',
    text: {
      ru: {
        title: 'Funky Fruits – Baby Sensory',
        kind: 'Сенсорное видео для малышей',
        summary: 'Яркие музыкальные и сенсорные видео для малышей.',
        details: '',
        about: babyAboutRu,
        role: babyRoleRu,
      },
      en: {
        title: 'Funky Fruits – Baby Sensory',
        kind: 'Sensory videos for babies',
        summary: 'Bright musical and sensory videos for babies.',
        details: '',
        about: babyAboutEn,
        role: babyRoleEn,
      },
    },
  },
  {
    id: 'lumi',
    theme: 'lumi',
    group: 'strips',
    link: 'https://www.youtube.com/channel/UCFcMo9qN4Sn1Fj4VH-T6f6Q',
    text: {
      ru: {
        title: 'Lumi – Baby Sensory',
        kind: 'Сенсорное видео для малышей',
        summary: 'Яркие музыкальные и сенсорные видео для малышей.',
        details: '',
        about: babyAboutRu,
        role: babyRoleRu,
      },
      en: {
        title: 'Lumi – Baby Sensory',
        kind: 'Sensory videos for babies',
        summary: 'Bright musical and sensory videos for babies.',
        details: '',
        about: babyAboutEn,
        role: babyRoleEn,
      },
    },
  },
  {
    id: 'personal',
    theme: 'personal',
    group: 'strips',
    text: {
      ru: {
        title: 'Личные проекты',
        kind: 'Для себя',
        summary: 'Временный текст: эксперименты, этюды и работы без заказчика.',
        details: 'Временный текст. Здесь будут личные работы и истории их создания.',
      },
      en: {
        title: 'Personal projects',
        kind: 'Just for me',
        summary: 'Placeholder text: experiments, studies and works without a client.',
        details: 'Placeholder text. Personal works and the stories behind them will go here.',
      },
    },
  },
  {
    id: 'freelance',
    theme: 'freelance',
    group: 'strips',
    text: {
      ru: {
        title: 'Фриланс',
        kind: 'Работа на заказ',
        summary: 'Временный текст: работы для клиентов и совместные проекты.',
        details: 'Временный текст. Здесь будут заказные работы, задачи и результаты.',
      },
      en: {
        title: 'Freelance',
        kind: 'Commissioned work',
        summary: 'Placeholder text: work for clients and collaborative projects.',
        details: 'Placeholder text. Commissioned works, tasks and results will go here.',
      },
    },
  },
];