export const languages = ['ru', 'en'] as const;
export type Lang = (typeof languages)[number];

export const translations = {
  ru: {
    htmlLang: 'ru',
    title: 'Daniel — 3D Generalist',
    description: 'Портфолио 3D Generalist: персонажи, миры и анимация.',
    nav: {
      home: 'Главная',
      works: 'Работы',
      about: 'Обо мне',
      contact: 'Контакты',
    },
    hero: {
      name: 'DANIEL',
      role: '3D GENERALIST',
      tagline: 'Я создаю персонажей, миры и вещи, которые кажутся живыми.',
      explore: 'Смотреть работы',
      scroll: 'Листай вниз',
      top: 'Наверх',
    },
    worlds: {
      title: 'Выбери мир',
      subtitle: 'Разные стили. Одинаковое внимание к деталям.',
      placeholder: 'Здесь появятся проекты.',
    },
    about: {
      title: 'Навыки и инструменты',
      placeholder: 'Здесь появятся навыки и программы.',
    },
    contact: {
      title: 'Контакты',
      placeholder: 'Здесь появятся ссылки и почта.',
    },
  },
  en: {
    htmlLang: 'en',
    title: 'Daniel — 3D Generalist',
    description: '3D Generalist portfolio: characters, worlds and animation.',
    nav: {
      home: 'Home',
      works: 'Works',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      name: 'DANIEL',
      role: '3D GENERALIST',
      tagline: 'I create characters, worlds, and things that feel alive.',
      explore: 'Explore works',
      scroll: 'Scroll to explore',
      top: 'Back to top',
    },
    worlds: {
      title: 'Select a World',
      subtitle: 'Different styles. Same attention to detail.',
      placeholder: 'Projects will appear here.',
    },
    about: {
      title: 'Skills & Tools',
      placeholder: 'Skills and tools will appear here.',
    },
    contact: {
      title: 'Contact',
      placeholder: 'Links and email will appear here.',
    },
  },
};