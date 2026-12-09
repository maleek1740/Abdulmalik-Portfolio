import { Download, Printer } from 'lucide-react';
import { useState } from 'react';
import {
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profileData';
import { downloadCvPdf } from '../utils/generateCvPdf';

export function CvStudio() {
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    try {
      await downloadCvPdf({
        template: 'executive',
        accent: 'cobalt',
        showAvailability: true,
        includePhoto: true,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      {/* Top Action Bar (Hidden on Print) */}
      <div className="no-print mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Curriculum Vitae · A4 PDF
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              Abdulmalik Kolawole — CV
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
          </div>
        </div>
      </div>

      {/* A4 Sheet Wrapper */}
      <div className="flex justify-center">
        <article
          aria-label="Printable A4 Curriculum Vitae"
          className="print-only-container w-full max-w-[210mm] min-h-[297mm] bg-white shadow-lg border border-slate-200 overflow-hidden text-slate-900"
        >
          <div className="grid min-h-[297mm] grid-cols-1 md:grid-cols-[32%_68%] print:grid-cols-[32%_68%]">
            {/* Left Sidebar */}
            <aside className="bg-slate-900 text-slate-100 p-7 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-7">
                <div className="flex justify-center sm:justify-start">
                  <img
                    src={PROFILE.portraitPhoto}
                    alt={PROFILE.name}
                    referrerPolicy="no-referrer"
                    className="h-28 w-28 rounded-xl object-cover object-top border border-white/20"
                  />
                </div>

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

              <div className="border-t border-white/15 pt-5 text-[11px] text-slate-300 leading-relaxed">
                <span className="block font-semibold text-white mb-0.5">Availability</span>
                Immediate start · Open to remote Shopify &amp; e-commerce roles globally.
              </div>
            </aside>

            {/* Main Right Column */}
            <div className="p-8 sm:p-10 space-y-7 bg-white">
              <header className="border-b border-blue-600/30 pb-5">
                <h2 className="font-display text-3xl sm:text-[34px] font-bold tracking-tight text-slate-900 leading-tight">
                  {PROFILE.name}
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] font-semibold text-blue-700">
                  {PROFILE.targetRoles.join('  ·  ')}
                </p>
              </header>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-blue-700 mb-2">
                  Professional Summary
                </h3>
                <p className="text-[12.5px] leading-relaxed text-slate-700">{PROFILE.summary}</p>
              </section>

              <section>
                <h3 className="text-xs font-bold tracking-wide text-blue-700 mb-3.5">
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
                <h3 className="text-xs font-bold tracking-wide text-blue-700 mb-3">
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
        </article>
      </div>
    </section>
  );
}
