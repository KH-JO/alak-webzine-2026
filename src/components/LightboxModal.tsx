import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

export interface LightboxImage {
  url: string;
  title: string;
  caption?: string;
  linkUrl?: string;
  linkLabel?: string;
  mediaType?: 'image' | 'video';
  posterUrl?: string;
}

interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-alak-navy/85 backdrop-blur-sm p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
    >
      <div
        className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="min-w-0 pr-4">
            <h3 className="text-sm sm:text-base font-bold text-alak-navy truncate">
              {image.title}
            </h3>
            {image.caption && (
              <p className="text-xs text-slate-500 truncate mt-0.5">{image.caption}</p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {image.linkUrl && (
              <a
                href={image.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-alak-purple text-white hover:bg-alak-purple-dark transition-colors"
              >
                <span>{image.linkLabel ?? '원문 보기'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-alak-navy hover:bg-slate-200/70 transition-colors"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-auto bg-slate-900/95 flex items-center justify-center p-3 sm:p-5">
          {image.mediaType === 'video' ? (
            <video
              key={image.url}
              src={image.url}
              poster={image.posterUrl}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="max-h-[75vh] w-full max-w-3xl rounded-lg shadow-lg bg-black"
            />
          ) : (
            <img
              src={image.url}
              alt={image.title}
              className="max-h-[75vh] w-auto object-contain rounded-lg shadow-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
}
