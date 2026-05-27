export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  description: string;
  video: string;
  duration: number;
  thumbnail: string;
  airDate: string;
}

export interface Anime {
  id: string;
  slug: string;
  title: string;
  title_japanese: string;
  description: string;
  banner: string;
  thumbnail: string;
  genres: string[];
  rating: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  releaseYear: number;
  totalEpisodes: number;
  duration: number;
  studio: string;
  tags: string[];
  isTrending: boolean;
  isPopular: boolean;
  isNew: boolean;
  episodes: Episode[];
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
}

export interface AnimeDatabase {
  anime: Anime[];
  genres: Genre[];
}

export interface WatchProgress {
  animeId: string;
  animeSlug: string;
  animeTitle: string;
  animeThumbnail: string;
  episodeId: string;
  episodeNumber: number;
  progress: number; // timestamp in seconds
  completed: boolean;
  lastWatched: string; // ISO date string
}

export interface Bookmark {
  animeId: string;
  animeSlug: string;
  animeTitle: string;
  animeThumbnail: string;
  animeRating: number;
  animeGenres: string[];
  addedAt: string; // ISO date string
}