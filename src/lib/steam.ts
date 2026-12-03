// Часы в Blender из Steam. Запрашиваются в момент сборки сайта (ключ или пароль в браузер не попадают).
// 1) Если задан ключ STEAM_API_KEY, используется официальный API Steam (надёжнее всего).
// 2) Иначе часы берутся с публичной страницы профиля (работает, пока Blender в блоке «Недавняя активность»).
// 3) Если ничего не вышло, вернётся null, и сайт покажет число из about.ts.

const STEAM_ID64 = '76561198808546171'; // твой SteamID64
const VANITY = 'F4Ntaz1'; // адрес профиля: steamcommunity.com/id/F4Ntaz1
const BLENDER_APPID = 365670;
const HOUR = 60 * 60 * 1000;

let cache: { at: number; hours: number | null } | null = null;

async function getJson(url: string): Promise<any> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function viaApi(key: string): Promise<number | null> {
  const url =
    'https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=' + key +
    '&steamid=' + STEAM_ID64 +
    '&include_played_free_games=1&appids_filter[0]=' + BLENDER_APPID + '&format=json';
  const data = await getJson(url);
  const minutes = data?.response?.games?.[0]?.playtime_forever;
  return typeof minutes === 'number' ? Math.round(minutes / 60) : null;
}

async function viaProfile(): Promise<number | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch('https://steamcommunity.com/id/' + VANITY + '/?l=english', {
      signal: controller.signal,
      headers: { 'Accept-Language': 'en-US,en;q=0.9' },
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const html = await res.text();
    const text = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
    // «5,809 hrs on record  Currently In-Game  Blender» или «... last played on Nov 26  Blender»
    const m = text.match(/([\d,.]+)\s*hrs on record(?:\s+(?:Currently In-Game|last played on [A-Za-z]{3,9} \d{1,2}(?:, \d{4})?))?\s+Blender\b/);
    if (!m || !m[1]) return null;
    const hours = Math.round(parseFloat(m[1].replace(/,/g, '')));
    return Number.isFinite(hours) ? hours : null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getBlenderHours(): Promise<number | null> {
  if (cache && Date.now() - cache.at < HOUR) return cache.hours;

  const key = (typeof process !== 'undefined' && process.env?.STEAM_API_KEY) || (import.meta as any).env?.STEAM_API_KEY || '';
  let hours: number | null = null;
  try {
    if (key) hours = await viaApi(key);
  } catch {
    // ключ не подошёл или Steam не ответил: пробуем страницу профиля
  }
  if (hours === null) {
    try {
      hours = await viaProfile();
    } catch {
      hours = null;
    }
  }
  cache = { at: Date.now() - (hours === null ? HOUR - 60 * 1000 : 0), hours };
  return hours;
}
