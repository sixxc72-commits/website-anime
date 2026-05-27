'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Settings, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  episodeNumber: number;
  totalEpisodes: number;
  onEpisodeChange?: (episode: number) => void;
  onEnded?: () => void;
  autoPlay?: boolean;
}

export default function VideoPlayer({
  src,
  poster,
  title,
  episodeNumber,
  totalEpisodes,
  onEpisodeChange,
  onEnded,
  autoPlay = false
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Hide controls after 3 seconds of inactivity
  useEffect(() => {
    const resetTimer = () => {
      setShowControls(true);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      controlsTimeoutRef.current = setTimeout(() => {
        if (isPlaying) {
          setShowControls(false);
        }
      }, 3000);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', resetTimer);
      container.addEventListener('touchstart', resetTimer);
      container.addEventListener('click', resetTimer);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      if (container) {
        container.removeEventListener('mousemove', resetTimer);
        container.removeEventListener('touchstart', resetTimer);
        container.removeEventListener('click', resetTimer);
      }
    };
  }, [isPlaying]);

  // Update progress
  useEffect(() => {
    const interval = setInterval(() => {
      if (videoRef.current && duration > 0) {
        const current = videoRef.current.currentTime;
        const pct = (current / duration) * 100;
        setProgress(pct);
        setCurrentTime(current);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [duration]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = (parseFloat(e.target.value) / 100) * duration;
    if (videoRef.current) {
      videoRef.current.currentTime = seekTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime -= 10;
    }
  };

  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  };

  const handleNextEpisode = () => {
    if (episodeNumber < totalEpisodes && onEpisodeChange) {
      onEpisodeChange(episodeNumber + 1);
    }
  };

  const handlePrevEpisode = () => {
    if (episodeNumber > 1 && onEpisodeChange) {
      onEpisodeChange(episodeNumber - 1);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (onEnded) {
      onEnded();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlaybackSpeedChange = (speed: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
      setPlaybackSpeed(speed);
      setShowSettings(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black aspect-video group"
      onClick={togglePlay}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full h-full object-contain"
        onLoadedMetadata={() => {
          if (videoRef.current) {
            setDuration(videoRef.current.duration);
          }
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
          const pct = (e.currentTarget.currentTime / duration) * 100;
          setProgress(pct);
        }}
        onEnded={handleVideoEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Play/Pause Overlay */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 flex items-center justify-center bg-black/30"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
            >
              <Play className="w-10 h-10 text-white fill-white ml-1" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 flex flex-col justify-end p-4 md:p-8"
          >
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="relative h-2 bg-zinc-600 rounded-full overflow-hidden cursor-pointer group/bar">
                <div
                  className="absolute inset-y-0 left-0 bg-red-600 rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeek}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onClick={(e) => e.stopPropagation()}
                />
                {/* Hover indicator */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full opacity-0 group-hover/bar:opacity-100 transition-opacity"
                  style={{ left: `${progress}%`, transform: 'translate(-50%, -50%)' }}
                />
              </div>
              {/* Time Display */}
              <div className="flex justify-between mt-2 text-xs md:text-sm text-white">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between gap-4">
              {/* Left Controls */}
              <div className="flex items-center gap-2 md:gap-4">
                {/* Play/Pause */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  ) : (
                    <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
                  )}
                </motion.button>

                {/* Skip Backward */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    skipBackward();
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors hidden md:block"
                >
                  <SkipBack className="w-6 h-6 text-white" />
                </motion.button>

                {/* Skip Forward */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    skipForward();
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors hidden md:block"
                >
                  <SkipForward className="w-6 h-6 text-white" />
                </motion.button>

                {/* Volume */}
                <div className="flex items-center gap-2 group/volume">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    ) : (
                      <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    )}
                  </motion.button>
                  <div className="w-0 overflow-hidden group-hover/volume:w-24 transition-all duration-300">
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        e.stopPropagation();
                        handleVolumeChange(parseFloat(e.target.value));
                      }}
                      className="w-full h-1 bg-zinc-600 rounded-full appearance-none cursor-pointer accent-red-600"
                    />
                  </div>
                </div>

                {/* Episode Info */}
                <div className="hidden md:block text-white text-sm">
                  <span className="font-medium">{title}</span>
                  <span className="text-zinc-400"> • Episode {episodeNumber}/{totalEpisodes}</span>
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2 md:gap-4">
                {/* Settings */}
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowSettings(!showSettings);
                    }}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <Settings className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </motion.button>

                  {/* Settings Dropdown */}
                  <AnimatePresence>
                    {showSettings && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full right-0 mb-2 bg-black/95 backdrop-blur-lg border border-zinc-800 rounded-xl p-4 min-w-[200px]"
                      >
                        <p className="text-white text-sm font-medium mb-3">Playback Speed</p>
                        <div className="space-y-2">
                          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                            <button
                              key={speed}
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePlaybackSpeedChange(speed);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                playbackSpeed === speed
                                  ? 'bg-red-600 text-white'
                                  : 'text-zinc-300 hover:bg-white/10'
                              }`}
                            >
                              {speed}x
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Previous Episode */}
                {episodeNumber > 1 && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevEpisode();
                    }}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <SkipBack className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </motion.button>
                )}

                {/* Next Episode */}
                {episodeNumber < totalEpisodes && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextEpisode();
                    }}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <SkipForward className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </motion.button>
                )}

                {/* Fullscreen */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFullscreen();
                  }}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <Maximize className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </motion.button>
              </div>
            </div>

            {/* Mobile Episode Info */}
            <div className="md:hidden mt-3 text-center">
              <p className="text-white text-sm font-medium">{title}</p>
              <p className="text-zinc-400 text-xs">Episode {episodeNumber}/{totalEpisodes}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}