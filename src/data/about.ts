import type { Lang } from '../i18n/translations';

type T = Record<Lang, string>;

// ---------- Навыки (значение от 0 до 100: меняй под себя) ----------
// Подписи уровня считаются автоматически: 90+ Эксперт, 75+ Продвинутый, 55+ Средний, 40+ Базовый, ниже: Изучаю
export const skills: { icon: string; value: number; name: T }[] = [
  { icon: 'light', value: 90, name: { ru: 'Постановка сцен, свет и рендер', en: 'Scene staging, lighting & rendering' } },
  { icon: 'cube', value: 82, name: { ru: 'Моделирование объектов и персонажей', en: 'Modeling: objects & characters' } },
  { icon: 'mesh', value: 80, name: { ru: 'Топология и UV-развёртки', en: 'Topology & UV unwrapping' } },
  { icon: 'bones', value: 75, name: { ru: 'Риггинг и развесовка', en: 'Rigging & weight painting' } },
  { icon: 'layers', value: 78, name: { ru: 'Композитинг', en: 'Compositing' } },
  { icon: 'curve', value: 60, name: { ru: 'Анимация', en: 'Animation' } },
  { icon: 'spark', value: 65, name: { ru: 'VFX и симуляции', en: 'VFX & simulations' } },
  { icon: 'brush', value: 75, name: { ru: 'Photoshop, рисунок и графический дизайн', en: 'Photoshop, drawing & graphic design' } },
  { icon: 'sphere', value: 35, name: { ru: 'Текстурирование (Substance Painter)', en: 'Texturing (Substance Painter)' } },
];

export const levelNames: Record<Lang, string[]> = {
  // по порядку: 90+, 75+, 55+, 40+, ниже
  ru: ['Эксперт', 'Продвинутый', 'Средний', 'Базовый', 'Изучаю'],
  en: ['Expert', 'Advanced', 'Intermediate', 'Basic', 'Learning'],
};

export function levelOf(value: number, lang: Lang): string {
  const names = levelNames[lang];
  const i = value >= 90 ? 0 : value >= 75 ? 1 : value >= 55 ? 2 : value >= 40 ? 3 : 4;
  return names[i] ?? '';
}

// ---------- Пятиугольник (профиль навыков) ----------
// value: где я сейчас, next: куда расту (пунктир и анимация роста)
export const radar: { value: number; next: number; label: T }[] = [
  { value: 90, next: 94, label: { ru: 'Свет и сцены', en: 'Lighting & staging' } },
  { value: 82, next: 88, label: { ru: 'Моделирование', en: 'Modeling' } },
  { value: 75, next: 82, label: { ru: 'Риги и тех. часть', en: 'Rigging & tech' } },
  { value: 63, next: 72, label: { ru: 'Анимация и VFX', en: 'Animation & VFX' } },
  { value: 72, next: 80, label: { ru: '2D и постобработка', en: '2D & post' } },
];

// ---------- Программы ----------
export const tools: { badge: string; name: string; note: T }[] = [
  { badge: 'Bl', name: 'Blender', note: { ru: 'основной инструмент', en: 'main tool' } },
  { badge: 'Ps', name: 'Photoshop', note: { ru: 'уверенно', en: 'confident' } },
  { badge: 'Ae', name: 'After Effects', note: { ru: 'базовый уровень', en: 'basics' } },
  { badge: 'Sp', name: 'Substance Painter', note: { ru: 'изучаю', en: 'learning' } },
];

// ---------- Тексты раздела ----------
export const about: Record<
  Lang,
  {
    title: string;
    intro: string[];
    stats: { value: string; label: string; hours?: boolean }[];
    radarCaption: string;
    radarNote: string;
    skillsTitle: string;
    toolsTitle: string;
    alsoTitle: string;
    also: string[];
  }
> = {
  ru: {
    title: 'Обо мне',
    intro: [
      'Я занимаюсь 3D около 5–6 лет: начинал как хобби, учился и делал то, что нравится. Больше трёх лет работаю профессионально, в студии. Сейчас в основном ставлю сцены, свет и рендер и отвечаю за картинку. Часто беру на себя техническую часть: проверяю модели и риги перед тем, как они идут дальше.',
      'Моделирую объекты и стилизованных персонажей, делаю топологию и развёртки. С реалистичными человеческими персонажами опыта меньше, я его активно набираю. Делаю риги для объектов и персонажей, понимаю развесовку и могу поправить её, если нужно. Умею симуляции и VFX.',
    ],
    stats: [
      { value: '5–6', label: 'лет в 3D' },
      { value: '3+', label: 'года в студии' },
      { value: '5 798', label: 'часов в Blender (Steam)', hours: true }, // число подставляется из Steam, это запасное
    ],
    radarCaption: 'Профиль навыков',
    radarNote: 'Сплошная линия: сейчас. Пунктир: куда расту.',
    skillsTitle: 'Навыки',
    toolsTitle: 'Программы',
    alsoTitle: 'Ещё',
    also: [
      'Техническая часть: проверка моделей и ригов',
      'Графический дизайн: обложки, шапки и аватарки для YouTube',
      'Рисую и делаю арты',
      'Быстро учусь и легко вливаюсь в новую тему',
    ],
  },
  en: {
    title: 'About me',
    intro: [
      "I've been doing 3D for about 5–6 years: it started as a hobby, learning and making what I liked. For more than three years I've worked professionally at a studio. Today I mostly stage scenes, set up lighting and render, and I'm responsible for the final picture. I often take on the technical side too: checking models and rigs before they move on.",
      "I model objects and stylized characters, and I do topology and UVs. I have less experience with realistic human characters and I'm actively building it. I make rigs for objects and characters, I understand weight painting and can fix it when needed. I also do simulations and VFX.",
    ],
    stats: [
      { value: '5–6', label: 'years in 3D' },
      { value: '3+', label: 'years in a studio' },
      { value: '5,798', label: 'hours in Blender (Steam)', hours: true },
    ],
    radarCaption: 'Skill profile',
    radarNote: 'Solid: now. Dashed: where I am growing.',
    skillsTitle: 'Skills',
    toolsTitle: 'Software',
    alsoTitle: 'Also',
    also: [
      'Technical side: checking models and rigs',
      'Graphic design: YouTube covers, banners and avatars',
      'Drawing and illustration',
      'Learn fast and easily get into a new topic',
    ],
  },
};

// Простые линейные иконки навыков (внутренность svg 24×24)
export const icons: Record<string, string> = {
  light:
    '<circle cx="12" cy="12" r="4" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" />',
  mesh: '<path d="M4 4h16v16H4z" /><path d="M4 12h16M12 4v16M4 4l16 16" />',
  bones:
    '<circle cx="5.5" cy="18.5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="18.5" cy="5.5" r="2" /><path d="M7 17l3.6-3.6M13.4 10.6L17 7" />',
  layers: '<path d="M12 4l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" />',
  curve: '<path d="M3 18c4.5 0 4.5-12 9-12s4.5 12 9 12" /><circle cx="3" cy="18" r="1.2" /><circle cx="21" cy="18" r="1.2" />',
  spark:
    '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 16v4M17 18h4" />',
  brush: '<path d="M4 20l1-4L16 5l3 3L8 19z" /><path d="M14 7l3 3" />',
  sphere: '<circle cx="12" cy="12" r="8" /><ellipse cx="12" cy="12" rx="8" ry="3" /><path d="M12 4v16" />',
};
