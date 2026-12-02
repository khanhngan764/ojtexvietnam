import { useEffect, useRef, useState, MouseEvent } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface EnhancedMediaFrameProps {
  src: string;
  alt: string;
  caption: string;
  kicker?: string;
  aspectClass?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  enableLightbox?: boolean;
}

export function EnhancedMediaFrame({
  src,
  alt,
  caption,
  kicker,
  aspectClass = 'aspect-[16/10]',
  imgClassName = 'object-center',
  fallbackLabel,
  enableLightbox = true,
}: EnhancedMediaFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty('--img-tx', `${(-relX * 3.5).toFixed(2)}px`);
    el.style.setProperty('--img-ty', `${(-relY * 2.5).toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty('--img-tx', '0px');
    el.style.setProperty('--img-ty', '0px');
  };

  return (
    <>
      <figure
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`ojx-img-glare group relative w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${aspectClass}`}
        style={{
          ['--img-tx' as string]: '0px',
          ['--img-ty' as string]: '0px',
        }}
      >
        <div
          className="w-full h-full transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transform: 'translate3d(var(--img-tx), var(--img-ty), 0) scale(1.02)',
          }}
        >
          <ResilientImage
            src={src}
            alt={alt}
            fallbackLabel={fallbackLabel ?? caption}
            className={`w-full h-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${imgClassName}`}
          />
        </div>

        {/* Diagonal light sweep */}
        <span aria-hidden="true" className="ojx-sheen" />

        {/* Architectural top-right zoom button */}
        {enableLightbox && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Phóng to ảnh: ${caption}`}
            className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-lg bg-slate-950/65 hover:bg-[#274E91] text-white border border-white/20 backdrop-blur-xs flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        )}

        {/* Measured contrast scrim + editorial caption reveal */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-slate-950/92 via-slate-950/55 to-transparent transition-opacity duration-200"
        />

        <figcaption className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
          {kicker && (
            <p className="font-mono text-[11px] font-semibold tracking-wide text-[#9DB8E8] drop-shadow-xs">
              {kicker}
            </p>
          )}
          <p className="font-display text-sm sm:text-base font-bold text-white mt-1 leading-snug drop-shadow-xs">
            {caption}
          </p>
        </figcaption>
      </figure>

      {/* Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="ojx-fade-in relative max-w-5xl w-full bg-[#0F172A] border border-slate-700 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
              <div className="min-w-0">
                {kicker && (
                  <p className="font-mono text-[11px] font-medium tracking-wide text-[#9DB8E8] truncate">
                    {kicker}
                  </p>
                )}
                <h3 className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Đóng ảnh phóng to"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DB8E8]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh] overflow-hidden">
              <ResilientImage
                src={src}
                alt={alt}
                fallbackLabel={caption}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
