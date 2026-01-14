import { useEffect, useState } from 'react';

interface CelebrationDisplayProps {
  imageUrl?: string;
  message: string;
  personName?: string;
  showConfetti?: boolean;
}

/**
 * CelebrationDisplay Component
 * Luxury Celebration Design:
 * - Full-screen celebration view with gradient background
 * - Animated message reveal with typewriter effect
 * - Floating particles and confetti animations
 * - Responsive layout for all screen sizes
 */
export default function CelebrationDisplay({
  imageUrl,
  message,
  personName = 'Tug\'ilgan kun bron',
  showConfetti = true,
}: CelebrationDisplayProps) {
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    setShowParticles(true);
    // Typewriter effect
    let index = 0;
    const interval = setInterval(() => {
      if (index <= message.length) {
        setDisplayedMessage(message.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [message]);

  return (
    <div className="relative w-full min-h-screen gradient-hero flex items-center justify-center overflow-hidden py-8">
      {/* Background particles */}
      {showParticles && (
        <>
          {[...Array(5)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute floating-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px',
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i}s`,
              }}
            >
              {['💝', '✨', '🎉', '💖', '⭐'][i % 5]}
            </div>
          ))}
        </>
      )}

      {/* Main content container */}
      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image section */}
          {imageUrl && (
            <div className="flex justify-center fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="glow-frame w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden">
                <img
                  src={imageUrl}
                  alt={personName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Message section */}
          <div className="flex flex-col justify-center gap-6 fade-in-up" style={{ animationDelay: '0.4s' }}>
            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Bugun
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Sening Kuning!
                </span>
              </h1>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>

            {/* Animated message */}
            <div className="space-y-4">
              <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-primary/20 shadow-lg">
                <p className="message-text text-center min-h-24 flex items-center justify-center">
                  {displayedMessage}
                  {displayedMessage.length < message.length && (
                    <span className="animate-pulse ml-1">|</span>
                  )}
                </p>
              </div>

              {/* Celebratory text */}
              <div className="text-center space-y-2">
                <p className="text-lg font-semibold text-primary">
                  ✨ Sizning maxsus kuningiz! ✨
                </p>
                <p className="text-sm text-muted-foreground">
                  Hayot sizga quvonch, baxt va muvaffaqiyat olib kelsin
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="flex justify-center gap-4 pt-4">
              <div className="text-3xl animate-bounce" style={{ animationDelay: '0s' }}>
                🎂
              </div>
              <div className="text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                🎉
              </div>
              <div className="text-3xl animate-bounce" style={{ animationDelay: '0.4s' }}>
                💖
              </div>
            </div>
          </div>
        </div>

        {/* Confetti burst effect */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={`confetti-${i}`}
                className="absolute confetti-burst"
                style={{
                  left: '50%',
                  top: '50%',
                  animation: `burst 0.8s ease-out forwards`,
                  animationDelay: `${i * 0.1}s`,
                  transform: `rotate(${(i / 8) * 360}deg) translateY(-100px)`,
                }}
              >
                {['🎊', '🎈', '✨', '🌟', '💝', '🎀', '🎁', '💫'][i % 8]}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
    </div>
  );
}
