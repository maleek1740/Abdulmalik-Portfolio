import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profileData';

interface PortfolioHeaderProps {
  activeMode: 'portfolio' | 'cv';
  onToggleMode: (mode: 'portfolio' | 'cv') => void;
  onNavigateSection: (sectionId: string) => void;
}

export function PortfolioHeader({
  activeMode,
  onToggleMode,
  onNavigateSection,
}: PortfolioHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeMode !== 'portfolio') {
      onToggleMode('portfolio');
      setTimeout(() => onNavigateSection(sectionId), 60);
    } else {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-[#f8f9fa]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (activeMode !== 'portfolio') {
              onToggleMode('portfolio');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('work');
            }}
            className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Selected Work
          </a>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('experience');
            }}
            className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Experience
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('capabilities');
            }}
            className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Capabilities
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onToggleMode(activeMode === 'portfolio' ? 'cv' : 'portfolio')}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-blue-600 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {activeMode === 'portfolio' ? 'View & Download CV' : 'Back to Portfolio'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <button
              type="button"
              onClick={() => handleLinkClick('work')}
              className="text-left py-2 hover:text-blue-600 cursor-pointer"
            >
              Selected Work
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('experience')}
              className="text-left py-2 hover:text-blue-600 cursor-pointer"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('capabilities')}
              className="text-left py-2 hover:text-blue-600 cursor-pointer"
            >
              Capabilities
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="text-left py-2 hover:text-blue-600 cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleMode(activeMode === 'portfolio' ? 'cv' : 'portfolio');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-600 transition-colors cursor-pointer"
            >
              {activeMode === 'portfolio' ? 'View & Download CV' : 'Back to Portfolio'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
