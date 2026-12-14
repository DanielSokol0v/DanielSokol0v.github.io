// Окна «Подробнее» с роликами слева и описанием справа: настройки каждого проекта.
// Чтобы добавить такое окно новому проекту, добавь блок по образцу ниже и впиши его id
// (из worlds.ts) в список в Worlds.astro.
//
// Как вставить свои ролики (для каждого проекта так же):
// 1. Положи mp4 в папку public/videos/<проект>/ (рекомендация: 720p, 3–8 секунд, без звука, до 3 МБ).
// 2. Впиши имя файла в src. Постер (заставка до загрузки) необязателен.
// 3. Чтобы клик по ролику открывал видео на YouTube, впиши ссылку в href (иначе оставь '').
// 4. Нужно больше трёх роликов: добавь ещё одну строку.
// Пока файла нет, вместо него показывается заглушка с именем файла.

import { clips as bubbleeeClips } from './bubbleeeClips';

export interface Clip {
  src: string;
  poster?: string;
  href?: string;
}

export interface DetailConfig {
  bg: string; // картинка-фон (лежит в public/images/...)
  base: string; // цвет «бумаги» вокруг картинки
  text: string;
  muted: string;
  accent: string;
  title: string; // цвет заголовка
  titleFont: string;
  titleWeight: number;
  titleSize: string;
  veil: string; // «заглушка» под текстом (цвет с прозрачностью)
  btnBg: string; // фон кнопки канала
  phBg: string; // фон-заглушка ролика, пока нет файла
  shadow: string; // тень под роликами
  clips: Clip[];
}

const three = (dir: string): Clip[] => [1, 2, 3].map((n) => ({ src: `/videos/${dir}/clip-${n}.mp4`, poster: '', href: '' }));

export const details: Record<string, DetailConfig> = {
  bubbleee: {
    bg: '/images/bubbleee/bubbleee-detail-bg.webp',
    base: '#fdefcb',
    text: '#4a3326',
    muted: '#5d4636',
    accent: '#e0245e',
    title: '#2b2a3a',
    titleFont: "'Fredoka', 'Nunito', 'Trebuchet MS', sans-serif",
    titleWeight: 700,
    titleSize: 'clamp(2.6rem, 5.6vw, 7rem)',
    veil: 'rgba(253, 239, 203, 0.9)',
    btnBg: 'rgba(255, 255, 255, 0.35)',
    phBg: 'linear-gradient(135deg, #ffd9a8, #ffc2d6)',
    shadow: 'rgba(120, 70, 30, 0.18)',
    clips: bubbleeeClips, // список роликов Bubbleee лежит в bubbleeeClips.ts
  },
  'funky-fruits': {
    bg: '/images/funky-fruits/funky-fruits-detail-bg.webp',
    base: '#04040b',
    text: '#f3ecff',
    muted: '#cfc4e6',
    accent: '#ff8a65',
    title: '#fff1d6',
    titleFont: "'Chewy', 'Nunito', 'Trebuchet MS', sans-serif",
    titleWeight: 400,
    titleSize: 'clamp(2.2rem, 3.8vw, 5.5rem)',
    veil: 'rgba(5, 5, 14, 0.82)',
    btnBg: 'rgba(255, 255, 255, 0.06)',
    phBg: 'linear-gradient(135deg, #2b2350, #5a2f4d)',
    shadow: 'rgba(0, 0, 0, 0.5)',
    clips: three('funky-fruits'),
  },
  lumi: {
    bg: '/images/lumi/lumi-detail-bg.webp',
    base: '#03040b',
    text: '#efeaff',
    muted: '#c7bce6',
    accent: '#ffd479',
    title: '#fff3c4',
    titleFont: "'Comfortaa', 'Nunito', 'Trebuchet MS', sans-serif",
    titleWeight: 700,
    titleSize: 'clamp(2.2rem, 3.8vw, 5.5rem)',
    veil: 'rgba(4, 4, 16, 0.82)',
    btnBg: 'rgba(255, 255, 255, 0.06)',
    phBg: 'linear-gradient(135deg, #1f2a5a, #3b2a6b)',
    shadow: 'rgba(0, 0, 0, 0.5)',
    clips: three('lumi'),
  },
};

// Цвета и фон окна проекта: подставляются только в окно этого проекта
export function detailCss(id: string, c: DetailConfig): string {
  const d = `.world-dialog[data-world="${id}"]`;
  return (
    `${d}{--w-bg:${c.base} !important;--w-text:${c.text} !important;--w-muted:${c.muted} !important;--w-accent:${c.accent} !important;` +
    `--bd-bg:url('${c.bg}');--bd-title:${c.title};--bd-title-font:${c.titleFont};--bd-title-weight:${c.titleWeight};--bd-title-size:${c.titleSize};` +
    `--bd-veil:${c.veil};--bd-btn-bg:${c.btnBg};--bd-ph-bg:${c.phBg};--bd-shadow:${c.shadow};background:${c.base} !important}`
  );
}
