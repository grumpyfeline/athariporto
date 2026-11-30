import React, { useEffect } from 'react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { MagnifierIcon } from './PortalIcons';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-scrim/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="y2k-window w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs">
            <MagnifierIcon />
            <span className="font-label text-label-sm uppercase text-light-on-surface">
              Case Study Inspector // {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study dialog"
            className="aero-bevel-secondary px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant font-label text-label-sm text-light-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Close ✕
          </button>
        </header>

        <div className="p-gutter-lg bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container/40 to-light-surface-container-lowest flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto text-left">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-stretch">
            <div
              className={`sm:col-span-5 ${project.imageContainerBg} border border-light-outline-variant rounded-sm overflow-hidden flex items-center justify-center min-h-[160px]`}
            >
              <ResilientImage
                src={project.imageSrc}
                alt={project.imageAlt}
                fallbackLabel={project.title}
                className={
                  project.imageFit === 'contain'
                    ? 'w-full h-full max-h-[180px] object-contain p-gutter-sm block'
                    : 'w-full h-full max-h-[180px] object-cover object-center block'
                }
              />
            </div>
            <div className="sm:col-span-7 flex flex-col justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">{project.category}</span>
                <h3 id="modal-project-title" className="font-headline text-headline-md text-light-on-surface">
                  {project.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {project.overview}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-label text-label-sm px-gutter-sm py-0.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="y2k-titlebar p-gutter-md rounded-sm border border-light-outline-variant flex flex-col gap-gutter-xs">
              <h4 className="font-label text-label-sm uppercase text-light-primary">Workflow & Approach</h4>
              <ul className="flex flex-col gap-gutter-xs list-disc pl-4 font-body text-body-md text-light-on-surface-variant">
                {project.methodology.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="y2k-titlebar p-gutter-md rounded-sm border border-light-outline-variant flex flex-col gap-gutter-xs">
              <h4 className="font-label text-label-sm uppercase text-light-secondary">Key Outputs</h4>
              <ul className="flex flex-col gap-gutter-xs list-disc pl-4 font-body text-body-md text-light-on-surface-variant">
                {project.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-gutter-xs border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="aero-bevel-secondary px-gutter-md py-gutter-xs rounded border border-light-outline-variant font-label text-label-lg text-light-on-surface cursor-pointer"
            >
              Back to Portfolio
            </button>
            <button
              type="button"
              onClick={() => onInquire(project.title)}
              className="aero-gloss-primary px-gutter-md py-gutter-xs rounded border border-light-primary font-label text-label-lg text-light-on-primary cursor-pointer"
            >
              Ask About This Project →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
