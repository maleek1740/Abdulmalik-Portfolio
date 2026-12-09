import { Check, Copy, Download, Printer, Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  ALL_SKILLS,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  formatPlainTextCv,
} from '../data/profileData';
import { AccentTheme, CvTemplate, downloadCvPdf } from '../utils/generateCvPdf';

const ACCENT_MAP: Record<
  AccentTheme,
  {
    label: string;
    swatch: string;
    primaryBg: string;
    primaryText: string;
    softBg: string;
    rule: string;
    sidebarBg: string;
  }
> = {
  cobalt: {
    label: 'Cobalt Blue',
    swatch: 'bg-blue-600',
    primaryBg: 'bg-blue-700',
    primaryText: 'text-blue-700',
    softBg: 'bg-blue-50/70',
    rule: 'border-blue-600/30',
    sidebarBg: 'bg-slate-900',
  },
  slate: {
    label: 'Classic Ink',
    swatch: 'bg-slate-900',
    primaryBg: 'bg-slate-900',
    primaryText: 'text-slate-900',
    softBg: 'bg-slate-100',
    rule: 'border-slate-300',
    sidebarBg: 'bg-slate-950',
  },
  forest: {
    label: 'Forest Green',
    swatch: 'bg-emerald-700',
    primaryBg: 'bg-emerald-800',
    primaryText: 'text-emerald-800',
    softBg: 'bg-emerald-50/70',
    rule: 'border-emerald-700/30',
    sidebarBg: 'bg-emerald-950',
  },
  burgundy: {
    label: 'Editorial Wine',
    swatch: 'bg-rose-800',
    primaryBg: 'bg-rose-900',
    primaryText: 'text-rose-900',
    softBg: 'bg-rose-50/70',
    rule: 'border-rose-800/30',
    sidebarBg: 'bg-stone-900',
  },
};

export function CvStudio() {
  const [template, setTemplate] = useState<CvTemplate>('executive');
  const [accent, setAccent] = useState<AccentTheme>('cobalt');
  const [showAvailability, setShowAvailability] = useState(true);
  const [includePhoto, setIncludePhoto] = useState(true);
  const [copiedCanvaText, setCopiedCanvaText] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const theme = ACCENT_MAP[accent];

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      await downloadCvPdf({
        template,
        accent,
        showAvailability,
        includePhoto,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleCopyForCanva = async () => {
    try {
      await navigator.clipboard.writeText(formatPlainTextCv());
      setCopiedCanvaText(true);
      setTimeout(() => setCopiedCanvaText(false), 2500);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      {/* Studio Controls Toolbar (Hidden on Print) */}
      <div className="no-print mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Canva-Grade Resume Builder · Instant PDF Download
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              Abdulmalik Kolawole — Curriculum Vitae
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={downloadingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-600 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {downloadingPdf ? 'Generating PDF...' : 'Download PDF'}
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>

            <button
              type="button"
              onClick={handleCopyForCanva}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedCanvaText ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Copied for Canva
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Text for Canva
                </>
              )}
            </button>
          </div>
        </div>

        {/* Customization Bar */}
        <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Template Selector */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'executive', label: 'Canva Executive' },
                  { id: 'modern', label: 'Modern Split' },
                  { id: 'ats', label: 'ATS Minimal' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTemplate(item.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    template === item.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Color Swatches */}
            <div className="flex items-center gap-2" role="group" aria-label="CV Accent Color">
              <span className="text-xs text-slate-500 mr-1">Accent:</span>
              {(Object.keys(ACCENT_MAP) as AccentTheme[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAccent(key)}
                  aria-label={ACCENT_MAP[key].label}
                  title={ACCENT_MAP[key].label}
                  className={`h-6 w-6 rounded-full ${ACCENT_MAP[key].swatch} transition-transform cursor-pointer ${
                    accent === key ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : 'opacity-80 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-5">
            {template !== 'ats' && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includePhoto}
                  onChange={(e) => setIncludePhoto(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                Include Portrait Photo
              </label>
            )}

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showAvailability}
                onChange={(e) => setShowAvailability(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              Show Immediate Availability
            </label>
          </div>
        </div>
      </div>

      {/* A4 Sheet Wrapper */}
      <div className="flex justify-center">
        <article
          aria-label="Printable A4 Curriculum Vitae"
          className="print-only-container w-full max-w-[210mm] min-h-[297mm] bg-white shadow-lg border border-slate-200 overflow-hidden text-slate-900"
        >
          {/* TEMPLATE 1: CANVA EXECUTIVE TWO-COLUMN */}
          {template === 'executive' && (
            <div className="grid min-h-[297mm] grid-cols-1 md:grid-cols-[32%_68%] print:grid-cols-[32%_68%]">
              {/* Left Sidebar */}
              <aside className={`${theme.sidebarBg} text-slate-100 p-7 sm:p-8 flex flex-col justify-between gap-8`}>
                <div className="space-y-7">
                  {includePhoto && (
                    <div className="flex justify-center sm:justify-start">
                      <img
                        src={PROFILE.portraitPhoto}
                        alt={PROFILE.name}
                        referrerPolicy="no-referrer"
                        className="h-28 w-28 rounded-xl object-cover object-top border border-white/20"
                      />
                    </div>
                  )}

                  <div>
                    <p className="text-[11px] font-medium text-slate-400 tracking-wide">
                      Contact
                    </p>
                    <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-200">
                      <div>
                        <span className="block text-[11px] text-slate-400">Location</span>
                        <span>{PROFILE.location}</span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Phone</span>
                        <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Email</span>
                        <span className="break-all">{PROFILE.email}</span>
                      </div>
                      <div>
                        <span className="block text-[11px] text-slate-400">Portfolio</span>
                        <span>Website &amp; links available on request</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/15 pt-6">
                    <p className="text-[11px] font-medium text-slate-400 tracking-wide">
                      Education
                    </p>
                    <div className="mt-3 space-y-1 text-xs">
                      <p className="font-semibold text-white">{PROFILE.education.degree}</p>
                      <p className="text-slate-300">{PROFILE.education.institution}</p>
                      <p className="font-mono tabular-nums text-slate-400">{PROFILE.education.year}</p>
                    </div>
                  </div>

                  <div className="border-t border-white/15 pt-6">
                    <p className="text-[11px] font-medium text-slate-400 tracking-wide">
                      Core Skills
                    </p>
                    <div className="mt-3 space-y-4">
                      {SKILL_GROUPS.map((group) => (
                        <div key={group.id}>
                          <p className="text-xs font-semibold text-white mb-1.5">{group.title}</p>
                          <ul className="space-y-1 text-[11.5px] leading-snug text-slate-300">
                            {group.items.map((skill) => (
                              <li key={skill}>{skill}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {showAvailability && (
                  <div className="border-t border-white/15 pt-5 text-[11px] text-slate-300 leading-relaxed">
                    <span className="block font-semibold text-white mb-0.5">Availability</span>
                    Immediate start · Open to remote Shopify &amp; e-commerce roles globally.
                  </div>
                )}
              </aside>

              {/* Main Right Column */}
              <div className="p-8 sm:p-10 space-y-7 bg-white">
                <header className={`border-b ${theme.rule} pb-5`}>
                  <h2 className="font-display text-3xl sm:text-[34px] font-bold tracking-tight text-slate-900 leading-tight">
                    {PROFILE.name}
                  </h2>
                  <p className={`mt-2 text-xs sm:text-[13px] font-semibold ${theme.primaryText}`}>
                    {PROFILE.targetRoles.join('  ·  ')}
                  </p>
                </header>

                <section>
                  <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} mb-2`}>
                    Professional Summary
                  </h3>
                  <p className="text-[12.5px] leading-relaxed text-slate-700">{PROFILE.summary}</p>
                </section>

                <section>
                  <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} mb-3.5`}>
                    Professional Experience
                  </h3>
                  <div className="space-y-5">
                    {EXPERIENCES.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-[13.5px] font-bold text-slate-900">
                            {exp.role}, <span className="font-semibold text-slate-700">{exp.company}</span>
                          </h4>
                          <span className="font-mono tabular-nums text-[11.5px] font-medium text-slate-500">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-slate-700 list-disc pl-4">
                          {exp.highlights.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="border-t border-slate-200 pt-5">
                  <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} mb-3`}>
                    Projects &amp; Venture Work
                  </h3>
                  <div className="space-y-3 text-[12px] leading-relaxed text-slate-700">
                    <div>
                      <p className="font-bold text-slate-900">Shop Link — E-Commerce Technology Startup</p>
                      <p className="mt-0.5">
                        Building an e-commerce technology startup centered on streamlined storefront links, structured catalog management, and automated merchant workflows.
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Practical Website / Web-App Development Work</p>
                      <p className="mt-0.5">
                        Built websites and web-based systems through practical development work applying frontend/backend fundamentals and AI workflow tooling.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* TEMPLATE 2: CANVA MODERN SPLIT */}
          {template === 'modern' && (
            <div className="flex min-h-[297mm] flex-col bg-white">
              {/* Top Color Header */}
              <div className={`${theme.primaryBg} text-white px-8 sm:px-10 py-8`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-5">
                    {includePhoto && (
                      <img
                        src={PROFILE.portraitPhoto}
                        alt={PROFILE.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-xl object-cover object-top border border-white/25 shrink-0"
                      />
                    )}
                    <div>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                        {PROFILE.name}
                      </h2>
                      <p className="mt-1.5 text-sm font-medium text-white/90">
                        {PROFILE.targetRoles.join('  |  ')}
                      </p>
                    </div>
                  </div>
                  {showAvailability && (
                    <p className="text-xs font-medium text-white/90 shrink-0">
                      Available Immediately · Remote
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-white/90">
                  <span>{PROFILE.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.email}</span>
                  <span aria-hidden="true">·</span>
                  <span>Portfolio links available on request</span>
                </div>
              </div>

              <div className="p-8 sm:p-10 space-y-7 flex-1">
                <section className={`${theme.softBg} rounded-xl p-5`}>
                  <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} mb-1.5`}>
                    Professional Summary
                  </h3>
                  <p className="text-[12.5px] leading-relaxed text-slate-800">{PROFILE.summary}</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-[65%_35%] print:grid-cols-[65%_35%] gap-8">
                  {/* Experience & Projects */}
                  <div className="space-y-6">
                    <section>
                      <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} border-b ${theme.rule} pb-1.5 mb-3.5`}>
                        Professional Experience
                      </h3>
                      <div className="space-y-5">
                        {EXPERIENCES.map((exp) => (
                          <div key={exp.id}>
                            <div className="flex items-baseline justify-between gap-2">
                              <h4 className="text-[13px] font-bold text-slate-900">
                                {exp.role} — {exp.company}
                              </h4>
                              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
                                {exp.period}
                              </span>
                            </div>
                            <ul className="mt-1.5 space-y-1 text-[12px] leading-relaxed text-slate-700 list-disc pl-4">
                              {exp.highlights.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} border-b ${theme.rule} pb-1.5 mb-3`}>
                        Projects
                      </h3>
                      <div className="space-y-2.5 text-[12px] leading-relaxed text-slate-700">
                        <div>
                          <p className="font-bold text-slate-900">Shop Link (Startup)</p>
                          <p>Building an e-commerce technology startup focused on storefront connectivity and automated operations.</p>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Practical Website / Web-App Development Work</p>
                          <p>Built websites and web-based systems through practical development work.</p>
                        </div>
                      </div>
                    </section>
                  </div>

                  {/* Skills & Education */}
                  <div className="space-y-6">
                    <section>
                      <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} border-b ${theme.rule} pb-1.5 mb-3`}>
                        Technical &amp; Ops Skills
                      </h3>
                      <div className="space-y-4">
                        {SKILL_GROUPS.map((group) => (
                          <div key={group.id}>
                            <p className="text-[12px] font-bold text-slate-900 mb-1">{group.title}</p>
                            <ul className="space-y-1 text-[11.5px] text-slate-700">
                              {group.items.map((item) => (
                                <li key={item}>· {item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h3 className={`text-xs font-bold tracking-wide ${theme.primaryText} border-b ${theme.rule} pb-1.5 mb-3`}>
                        Education
                      </h3>
                      <div className="text-[12px] space-y-0.5">
                        <p className="font-bold text-slate-900">{PROFILE.education.degree}</p>
                        <p className="text-slate-700">{PROFILE.education.institution}</p>
                        <p className="font-mono tabular-nums text-slate-500">{PROFILE.education.year}</p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE 3: ATS MINIMAL SINGLE-COLUMN */}
          {template === 'ats' && (
            <div className="p-9 sm:p-11 space-y-6 bg-white">
              <header className="border-b border-slate-300 pb-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  {PROFILE.name}
                </h2>
                <p className={`mt-1 text-xs font-semibold ${theme.primaryText}`}>
                  {PROFILE.targetRoles.join('  |  ')}
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {PROFILE.location}
                  <span className="mx-2">·</span>
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                  <span className="mx-2">·</span>
                  {PROFILE.email}
                  {showAvailability && (
                    <>
                      <span className="mx-2">·</span>
                      <span className="font-medium text-slate-800">Available Immediately (Remote)</span>
                    </>
                  )}
                </p>
              </header>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1 mb-2">
                  Professional Summary
                </h3>
                <p className="text-[12.5px] leading-relaxed text-slate-700">{PROFILE.summary}</p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1 mb-2">
                  Core Skills
                </h3>
                <p className="text-[12px] leading-relaxed text-slate-700">
                  {ALL_SKILLS.join('  ·  ')}
                </p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1 mb-3">
                  Professional Experience
                </h3>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-[13px] font-bold text-slate-900">
                          {exp.role}, {exp.company}
                          {exp.location ? ` (${exp.location})` : ''}
                        </h4>
                        <span className="font-mono tabular-nums text-xs text-slate-600">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-[12px] leading-relaxed text-slate-700 list-disc pl-4">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1 mb-2">
                  Projects
                </h3>
                <div className="space-y-2 text-[12px] leading-relaxed text-slate-700">
                  <p>
                    <span className="font-bold text-slate-900">Shop Link:</span> Building an e-commerce technology startup for storefront connectivity and automated operations.
                  </p>
                  <p>
                    <span className="font-bold text-slate-900">Practical Website / Web-App Development Work:</span> Built websites and web-based systems through practical development work.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1 mb-2">
                  Education
                </h3>
                <div className="flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold text-slate-900">
                    {PROFILE.education.degree}, {PROFILE.education.institution}
                  </span>
                  <span className="font-mono tabular-nums text-xs text-slate-600">
                    {PROFILE.education.year}
                  </span>
                </div>
              </section>
            </div>
          )}
        </article>
      </div>

      {/* Subtle Bottom Action Reminder */}
      <div className="no-print mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
        <Sparkles className="h-3.5 w-3.5 text-blue-600" />
        <span>
          Click &ldquo;Download PDF&rdquo; to save Abdulmalik_Kolawole_CV.pdf directly to your device.
        </span>
      </div>
    </section>
  );
}
