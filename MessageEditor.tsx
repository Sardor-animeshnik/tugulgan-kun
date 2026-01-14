import { useState } from 'react';

interface MessageEditorProps {
  message: string;
  onMessageChange: (message: string) => void;
  isAnimating?: boolean;
}

/**
 * MessageEditor Component
 * Luxury Celebration Design:
 * - Elegant textarea with rose pink accents
 * - Character count display
 * - Smooth focus animations
 * - Handwritten-style font option
 */
export default function MessageEditor({
  message,
  onMessageChange,
  isAnimating = false,
}: MessageEditorProps) {
  const [isFocused, setIsFocused] = useState(false);
  const maxLength = 500;
  const characterCount = message.length;

  return (
    <div className="w-full max-w-2xl mx-auto fade-in-up">
      <div className="mb-4">
        <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
          Tug'ilgan kun xabari
        </label>
        <p className="text-xs text-muted-foreground mb-3">
          Sizning iliq tilaklaringizni yozing va tug'ilgan kunni nishonlang
        </p>
      </div>

      <div
        className={`
          relative rounded-xl border-2 transition-all duration-300
          ${isFocused
            ? 'border-primary bg-primary/5 shadow-lg shadow-primary/20'
            : 'border-border bg-card'
          }
        `}
      >
        <textarea
          id="message"
          value={message}
          onChange={(e) => onMessageChange(e.target.value.slice(0, maxLength))}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Bugun sening kuning! Hayoting quvonch, baxt va muvaffaqiyatlarga to'lsin 🎉💖"
          maxLength={maxLength}
          className={`
            w-full p-4 bg-transparent text-foreground placeholder-muted-foreground
            resize-none focus:outline-none font-poppins text-base leading-relaxed
            ${isAnimating ? 'typewriter' : ''}
          `}
          rows={6}
          aria-label="Birthday message"
        />

        {/* Character count */}
        <div className="absolute bottom-3 right-3 text-xs text-muted-foreground bg-background px-2 py-1 rounded">
          {characterCount}/{maxLength}
        </div>

        {/* Decorative corner element */}
        <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-accent/20 to-transparent rounded-bl-xl pointer-events-none" />
      </div>

      {/* Message preview with handwritten style */}
      {message && (
        <div className="mt-6 p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20">
          <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            Xabar ko'rinishi
          </p>
          <p className="message-text text-center leading-relaxed">
            {message}
          </p>
        </div>
      )}

      {/* Tips */}
      <div className="mt-4 text-xs text-muted-foreground space-y-2">
        <p>💡 <span className="font-semibold">Maslahat:</span> Emojis qo'shib, xabaringizni yanada iliq qiling!</p>
        <p>✨ Xabar avtomatik ravishda animatsiya bilan ko'rsatiladi</p>
      </div>
    </div>
  );
}
