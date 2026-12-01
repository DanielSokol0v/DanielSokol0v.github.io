// Получает список последних видео канала из публичной RSS-ленты YouTube.
// Ключи и регистрация не нужны. Результат кэшируется на час, чтобы не дёргать YouTube при каждом обновлении страницы.

const HOUR = 60 * 60 * 1000;
const cache = new Map<string, { at: number; ids: string[] }>();

export async function getVideoIds(channelId: string): Promise<string[]> {
  if (!channelId) return [];

  const hit = cache.get(channelId);
  if (hit && Date.now() - hit.at < HOUR) return hit.ids;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000); // не ждём YouTube дольше 4 секунд
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`YouTube answered ${res.status}`);

    const xml = await res.text();
    const ids = Array.from(xml.matchAll(/<yt:videoId>([\w-]{11})<\/yt:videoId>/g))
      .map((m) => m[1])
      .filter((id): id is string => Boolean(id));

    cache.set(channelId, { at: Date.now(), ids });
    return ids;
  } catch {
    // Не получилось: повторим через минуту, а пока вернём старый список (если был)
    cache.set(channelId, { at: Date.now() - HOUR + 60 * 1000, ids: hit?.ids ?? [] });
    return hit?.ids ?? [];
  }
}
