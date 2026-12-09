// Ролики для окна «Подробнее» проекта Bubbleee (левая колонка).
// Как добавить свой ролик:
// 1. Положи mp4 в папку public/videos/bubbleee/ (рекомендация: 720p, 3–8 секунд, без звука, до 3 МБ).
// 2. Впиши имя файла в src ниже. Постер (картинка-заставка) необязателен: положи рядом .webp или .jpg и впиши в poster.
// 3. Если хочешь, чтобы клик по ролику открывал видео на YouTube, впиши ссылку в href (иначе оставь пустым '').
// Нужно больше трёх роликов: добавь ещё одну строку по такому же образцу.
// Пока файла нет, на его месте показывается цветная заглушка с именем файла.

export interface Clip {
  src: string;
  poster?: string;
  href?: string;
}

export const clips: Clip[] = [
  { src: '/videos/bubbleee/clip-1.mp4', poster: '', href: '' },
  { src: '/videos/bubbleee/clip-2.mp4', poster: '', href: '' },
  { src: '/videos/bubbleee/clip-3.mp4', poster: '', href: '' },
];
