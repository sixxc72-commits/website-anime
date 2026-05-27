'use client';

import { motion } from 'framer-motion';
import { Play, Bookmarked, Bookmark } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Anime } from '@/types/anime';
import { isBookmarked } from '@/lib/anime-data';

interface AnimeCardProps {
  anime: Anime;
  priority?: boolean;
}

export default function AnimeCard({ anime, priority = false }: AnimeCardProps) {
  const [isBookmarkedLocal, setIsBookmarkedLocal] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const { addBookmark, removeBookmark, isBookmarked: checkBookmarked } = require('@/lib/anime-data');

    if (checkBookmarked(anime.id)) {
      removeBookmark(anime.id);
      setIsBookmarkedLocal(false);
    } else {
      addBookmark(anime);
      setIsBookmarkedLocal(true);
    }
  };

  return (
    <Link href={`/anime/${anime.slug}`}>
      <motion.div
        className="relative group cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Card Container */}
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 shadow-2xl">
          {/* Thumbnail Image */}
          <div className="relative w-full h-full">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-zinc-800 animate-pulse" />
            )}
            <Image
              src={anime.thumbnail}
              alt={anime.title}
              fill
              className={`object-cover transition-all duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              priority={priority}
              onLoad={() => setImageLoaded(true)}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            {/* New Badge */}
            {anime.isNew && (
              <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                NEW
              </div>
            )}

            {/* Rating Badge */}
            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              {anime.rating.toFixed(1)}
            </div>

            {/* Play Button Overlay (visible on hover) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>

            {/* Bookmark Button */}
            <button
              onClick={handleBookmarkClick}
              className="absolute bottom-3 right-3 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-600 hover:scale-110"
            >
              {isBookmarked(anime.id) || isBookmarkedLocal ? (
                <Bookmarked className="w-5 h-5 text-red-500 fill-red-500" />
              ) : (
                <Bookmark className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Card Content */}
        <div className="mt-3 px-1">
          <h3 className="font-bold text-white text-sm md:text-base line-clamp-2 group-hover:text-red-500 transition-colors">
            {anime.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400">
            <span>{anime.releaseYear}</span>
            <span>•</span>
            <span>{anime.totalEpisodes} Episodes</span>
            {anime.genres.length > 0 && (
              <>
                <span>•</span>
                <span className="truncate max-w-[100px]">{anime.genres[0]}</span>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}