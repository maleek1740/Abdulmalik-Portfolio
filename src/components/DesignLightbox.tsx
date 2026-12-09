import { X } from 'lucide-react';
import { useEffect } from 'react';
import { DesignWorkItem } from '../data/profileData';

interface DesignLightboxProps {
  design: DesignWorkItem | null;
  onClose: () => void;
}

export function DesignLightbox({ design, onClose }: DesignLightboxProps) {
  useEffect(() => {
    if (!design) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [design, onClose]);

  if (!design) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close design preview"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-800 border border-slate-200 shadow-sm hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          className={`flex max-h-[62vh] w-full items-center justify-center overflow-hidden ${design.surfaceBg} p-4 sm:p-8`}
        >
          <img
            src={design.image}
            alt={design.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[54vh] w-auto max-w-full object-contain rounded-lg"
          />
        </div>

        <div className="p-6 sm:p-8 border-t border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{design.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>{design.client}</span>
          </div>
          <h3
            id="design-lightbox-title"
            className="font-sans text-xl font-medium text-slate-900 tracking-tight"
          >
            {design.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{design.description}</p>
        </div>
      </div>
    </div>
  );
}
