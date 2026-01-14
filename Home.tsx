import { useState } from 'react';
import CelebrationDisplay from '@/components/CelebrationDisplay';
import ImageUpload from '@/components/ImageUpload';
import MessageEditor from '@/components/MessageEditor';
import MusicToggle from '@/components/MusicToggle';
import { Button } from '@/components/ui/button';

/**
 * Home Page - Birthday Congratulation Website
 * Luxury Celebration Design:
 * - Multi-step celebration experience
 * - Image upload with drag-and-drop
 * - Personalized message editor
 * - Full-screen celebration display
 * - Smooth animations and transitions
 */
export default function Home() {
  const [step, setStep] = useState<'input' | 'celebrate'>('input');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [message, setMessage] = useState(
    'Bugun sening kuning! Hayoting quvonch, baxt va muvaffaqiyatlarga to\'lsin 🎉💖'
  );
  const [personName, setPersonName] = useState('Tug\'ilgan kun bron');
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleImageSelect = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const handleCelebrate = () => {
    if (message.trim()) {
      setStep('celebrate');
    }
  };

  const handleReset = () => {
    setStep('input');
    setImageFile(null);
    setImagePreview('');
    setMessage('Bugun sening kuning! Hayoting quvonch, baxt va muvaffaqiyatlarga to\'lsin 🎉💖');
    setPersonName('Tug\'ilgan kun bron');
  };

  if (step === 'celebrate') {
    return (
      <>
        <CelebrationDisplay
          imageUrl={imagePreview}
          message={message}
          personName={personName}
          showConfetti={true}
        />
        <MusicToggle isPlaying={musicPlaying} onToggle={setMusicPlaying} />

        {/* Reset button */}
        <button
          onClick={handleReset}
          className="fixed top-8 left-8 z-50 px-4 py-2 bg-white/80 backdrop-blur-sm text-foreground rounded-full font-semibold hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          ← Orqaga
        </button>
      </>
    );
  }

  return (
    <div className="min-h-screen gradient-hero py-12 px-4">
      <MusicToggle isPlaying={musicPlaying} onToggle={setMusicPlaying} />

      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Tug'ilgan Kun
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Tabrigi
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sizning sevimli shaxsning tug'ilgan kunini nishonlang. Rasm yuklang, xabar yozing va bayram qilishni boshlang!
          </p>
          <div className="flex gap-2 justify-center mt-6">
            <div className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold">
              ✨ Zamonaviy Dizayn
            </div>
            <div className="px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold">
              💝 Hissiyotlarga Boy
            </div>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="mb-12 flex justify-center">
          <img
            src="/images/decorative-divider.jpg"
            alt="Divider"
            className="w-full max-w-md h-12 object-contain opacity-80"
          />
        </div>

        {/* Input form */}
        <div className="space-y-12">
          {/* Person name input */}
          <div className="fade-in-up" style={{ animationDelay: '0.1s' }}>
            <label htmlFor="personName" className="block text-sm font-semibold text-foreground mb-3">
              Tug'ilgan kunni nishonlayotgan shaxsning ismi
            </label>
            <input
              id="personName"
              type="text"
              value={personName}
              onChange={(e) => setPersonName(e.target.value)}
              placeholder="Masalan: Aysha, Alisher, Farida..."
              className="w-full px-4 py-3 rounded-xl border-2 border-border bg-card text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none transition-all duration-300"
            />
          </div>

          {/* Image upload */}
          <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
            <label className="block text-sm font-semibold text-foreground mb-4">
              Tug'ilgan kunni tasvir
            </label>
            <ImageUpload
              onImageSelect={handleImageSelect}
              previewUrl={imagePreview}
              onClear={handleClearImage}
            />
          </div>

          {/* Message editor */}
          <div className="fade-in-up" style={{ animationDelay: '0.3s' }}>
            <MessageEditor
              message={message}
              onMessageChange={setMessage}
            />
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button
              onClick={handleCelebrate}
              disabled={!message.trim()}
              className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🎉 Bayram Qilishni Boshlang
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary/10 transition-all duration-300"
            >
              ↻ Qayta Boshlash
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border text-center fade-in-up" style={{ animationDelay: '0.5s' }}>
          <p className="text-muted-foreground text-sm">
            ✨ Yaxshi tilaklar bilan yaratilgan ✨
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Har bir tug'ilgan kun nishonlanishga layoqlidir
          </p>
        </div>
      </div>
    </div>
  );
}
