import { Anime, AnimeDatabase, Episode, WatchProgress, Bookmark } from '@/types/anime';
import animeData from '@/data/anime.json';

export function getAnimeDatabase(): AnimeDatabase {
  return animeData as AnimeDatabase;
}

export function getAllAnime(): Anime[] {
  const db = getAnimeDatabase();
  return db.anime;
}

export function getAnimeBySlug(slug: string): Anime | undefined {
  const animeList = getAllAnime();
  return animeList.find(anime => anime.slug === slug);
}

export function getAnimeById(id: string): Anime | undefined {
  const animeList = getAllAnime();
  return animeList.find(anime => anime.id === id);
}

export function getEpisode(animeSlug: string, episodeNumber: number): Episode | undefined {
  const anime = getAnimeBySlug(animeSlug);
  if (!anime) return undefined;
  return anime.episodes.find(ep => ep.episodeNumber === episodeNumber);
}

export function getTrendingAnime(): Anime[] {
  const animeList = getAllAnime();
  return animeList.filter(anime => anime.isTrending);
}

export function getPopularAnime(): Anime[] {
  const animeList = getAllAnime();
  return animeList.filter(anime => anime.isPopular);
}

export function getNewAnime(): Anime[] {
  const animeList = getAllAnime();
  return animeList.filter(anime => anime.isNew);
}

export function getTopRatedAnime(): Anime[] {
  const animeList = getAllAnime();
  return [...animeList].sort((a, b) => b.rating - a.rating);
}

export function searchAnime(query: string): Anime[] {
  const animeList = getAllAnime();
  const lowerQuery = query.toLowerCase();
  return animeList.filter(anime =>
    anime.title.toLowerCase().includes(lowerQuery) ||
    anime.title_japanese.includes(lowerQuery) ||
    anime.genres.some(g => g.toLowerCase().includes(lowerQuery)) ||
    anime.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
    anime.studio.toLowerCase().includes(lowerQuery)
  );
}

export function getAnimeByGenre(genre: string): Anime[] {
  const animeList = getAllAnime();
  return animeList.filter(anime =>
    anime.genres.some(g => g.toLowerCase() === genre.toLowerCase())
  );
}

export function getRecommendedAnime(excludeAnimeId: string): Anime[] {
  const animeList = getAllAnime();
  return animeList
    .filter(anime => anime.id !== excludeAnimeId)
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);
}

// LocalStorage helpers for bookmarks
export const BOOKMARKS_KEY = 'lenzyii-bookmarks';

export function getBookmarks(): Bookmark[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(BOOKMARKS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function addBookmark(anime: Anime): void {
  const bookmarks = getBookmarks();
  const exists = bookmarks.find(b => b.animeId === anime.id);

  if (exists) return;

  const newBookmark: Bookmark = {
    animeId: anime.id,
    animeSlug: anime.slug,
    animeTitle: anime.title,
    animeThumbnail: anime.thumbnail,
    animeRating: anime.rating,
    animeGenres: anime.genres,
    addedAt: new Date().toISOString()
  };

  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify([...bookmarks, newBookmark]));
}

export function removeBookmark(animeId: string): void {
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter(b => b.animeId !== animeId);
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filtered));
}

export function isBookmarked(animeId: string): boolean {
  const bookmarks = getBookmarks();
  return bookmarks.some(b => b.animeId === animeId);
}

// LocalStorage helpers for watch history
export const WATCH_HISTORY_KEY = 'lenzyii-watch-history';
export const WATCH_PROGRESS_KEY = 'lenzyii-watch-progress';

export function getWatchHistory(): WatchProgress[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(WATCH_HISTORY_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getWatchProgress(animeId: string): number {
  if (typeof window === 'undefined') return 0;
  const stored = localStorage.getItem(WATCH_PROGRESS_KEY);
  const progress: Record<string, number> = stored ? JSON.parse(stored) : {};
  return progress[animeId] || 0;
}

export function updateWatchProgress(
  animeId: string,
  episodeId: string,
  progress: number,
  duration: number
): void {
  if (typeof window === 'undefined') return;

  // Update progress
  const stored = localStorage.getItem(WATCH_PROGRESS_KEY);
  const progressData: Record<string, number> = stored ? JSON.parse(stored) : {};
  progressData[animeId] = progress;
  localStorage.setItem(WATCH_PROGRESS_KEY, JSON.stringify(progressData));

  // Update history
  const anime = getAnimeById(animeId);
  if (!anime) return;

  const history = getWatchHistory();
  const existingIndex = history.findIndex(h => h.animeId === animeId);

  const watchEntry: WatchProgress = {
    animeId: anime.id,
    animeSlug: anime.slug,
    animeTitle: anime.title,
    animeThumbnail: anime.thumbnail,
    episodeId,
    episodeNumber: parseInt(episodeId.split('-')[1]) || 1,
    progress,
    completed: progress >= duration - 30, // Mark as completed if within 30 seconds of end
    lastWatched: new Date().toISOString()
  };

  if (existingIndex >= 0) {
    history[existingIndex] = watchEntry;
  } else {
    history.unshift(watchEntry);
  }

  // Keep only last 20 entries
  const trimmedHistory = history.slice(0, 20);
  localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify(trimmedHistory));
}

export function getContinueWatching(): Anime[] {
  if (typeof window === 'undefined') return [];

  const history = getWatchHistory();
  const uniqueAnimeIds = [...new Set(history.map(h => h.animeId))];

  return uniqueAnimeIds
    .map(id => getAnimeById(id))
    .filter((anime): anime is Anime => anime !== undefined)
    .slice(0, 6);
}