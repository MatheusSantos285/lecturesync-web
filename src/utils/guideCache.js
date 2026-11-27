const CACHE_KEY = '@LectureSync:recentGuidesCache';
const MAX_CACHED_GUIDES = 5;

export function saveGuideToCache(guia) {
  if (!guia?.id) return;
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]');
    const filtered = Array.isArray(cached)
      ? cached.filter((item) => item?.id && item.id !== guia.id)
      : [];
    filtered.unshift({
      id: guia.id,
      data: guia,
      cachedAt: new Date().toISOString(),
    });
    localStorage.setItem(CACHE_KEY, JSON.stringify(filtered.slice(0, MAX_CACHED_GUIDES)));
  } catch {
    // Cache indisponível (armazenamento cheio ou bloqueado): segue sem cache.
  }
}

export function getGuideFromCache(id) {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]');
    if (!Array.isArray(cached)) return null;
    return cached.find((item) => item?.id === id)?.data ?? null;
  } catch {
    return null;
  }
}
