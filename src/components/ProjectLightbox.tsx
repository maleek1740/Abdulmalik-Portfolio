import { Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/profileData';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project detail"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-800 border border-slate-200 shadow-sm hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {project.image && !imgFailed ? (
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
            <Layers className="h-10 w-10 text-slate-400 mb-3" />
            <p className="font-display text-lg font-semibold text-slate-700">{project.title}</p>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.timeframe}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>
            <h3 id="lightbox-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">{project.summary}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 border-t border-slate-200 pt-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Operational Challenge</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-2">Systems Solution</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6">
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Key Deliverables</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-500">
              {project.stack.join(' · ')}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Close Walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
