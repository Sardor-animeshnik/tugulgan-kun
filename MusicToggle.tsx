import { Music, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface MusicToggleProps {
  isPlaying?: boolean;
  onToggle?: (playing: boolean) => void;
}

/**
 * MusicToggle Component
 * Luxury Celebration Design:
 * - Elegant music control button with rose pink accents
 * - Smooth animations and hover effects
 * - Audio playback control
 */
export default function MusicToggle({ isPlaying = false, onToggle }: MusicToggleProps) {
  const [playing, setPlaying] = useState(isPlaying);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.play().catch(() => {
          // Autoplay might be blocked by browser
          setPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [playing]);

  const handleToggle = () => {
    const newState = !playing;
    setPlaying(newState);
    onToggle?.(newState);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={handleToggle}
        className={`
          relative p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl
          scale-on-hover
          ${playing
            ? 'bg-primary text-white'
            : 'bg-white text-primary border-2 border-primary'
          }
        `}
        aria-label={playing ? 'Musiqa o\'chiring' : 'Musiqa yoqing'}
        title={playing ? 'Musiqa o\'chiring' : 'Musiqa yoqing'}
      >
        {playing ? (
          <>
            <Volume2 size={24} />
            {/* Animated music waves */}
            <div className="absolute inset-0 rounded-full border-2 border-primary opacity-20 animate-pulse" />
            <div
              className="absolute inset-0 rounded-full border-2 border-primary opacity-10 animate-pulse"
              style={{ animationDelay: '0.3s' }}
            />
          </>
        ) : (
          <VolumeX size={24} />
        )}
      </button>

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        loop
        crossOrigin="anonymous"
      >
        <source
          src="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=="
          type="audio/wav"
        />
      </audio>

      {/* Tooltip */}
      {!playing && (
        <div className="absolute bottom-full right-0 mb-3 px-3 py-1 bg-foreground text-background text-xs rounded-lg whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
          Musiqa yoqing
        </div>
      )}
    </div>
  );
}
