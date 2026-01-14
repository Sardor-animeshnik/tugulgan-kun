import { Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  previewUrl?: string;
  onClear?: () => void;
}

/**
 * ImageUpload Component
 * Luxury Celebration Design:
 * - Elegant drag-and-drop zone with rose pink accents
 * - Smooth animations and hover effects
 * - Golden glow frame for preview image
 * - Responsive design with mobile support
 */
export default function ImageUpload({ onImageSelect, previewUrl, onClear }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      onImageSelect(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  if (previewUrl) {
    return (
      <div className="relative w-full max-w-md mx-auto fade-in-up">
        <div className="glow-frame aspect-square rounded-full overflow-hidden">
          <img
            src={previewUrl}
            alt="Birthday person"
            className="w-full h-full object-cover"
          />
        </div>
        {onClear && (
          <button
            onClick={onClear}
            className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-all duration-200 shadow-lg hover:shadow-xl"
            aria-label="Remove image"
          >
            <X size={20} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`
        relative w-full max-w-md mx-auto p-8 rounded-2xl border-2 border-dashed
        transition-all duration-300 cursor-pointer fade-in-up
        ${isDragging
          ? 'border-primary bg-primary/10 scale-105'
          : 'border-accent/50 bg-accent/5 hover:border-accent hover:bg-accent/10'
        }
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Upload birthday photo"
      />

      <div className="flex flex-col items-center justify-center gap-4">
        <div className={`
          p-4 rounded-full transition-all duration-300
          ${isDragging ? 'bg-primary text-white scale-110' : 'bg-accent/20 text-accent'}
        `}>
          <Upload size={32} />
        </div>

        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragging ? 'Rasm shu yerga qo\'ying' : 'Tug\'ilgan kunni tasvir yuklang'}
          </h3>
          <p className="text-sm text-muted-foreground">
            Rasm shu yerga sudrab olib keling yoki bosing
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            JPG, PNG, GIF (max 10MB)
          </p>
        </div>

        <div className="flex gap-2 text-xs text-muted-foreground">
          <span className="px-3 py-1 bg-background rounded-full">Drag & Drop</span>
          <span className="px-3 py-1 bg-background rounded-full">Click to Browse</span>
        </div>
      </div>

      {/* Decorative particles */}
      <div className="absolute top-2 left-2 text-accent opacity-20">✨</div>
      <div className="absolute bottom-2 right-2 text-primary opacity-20">💝</div>
    </div>
  );
}
