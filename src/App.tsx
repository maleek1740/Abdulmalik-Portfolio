import {
  ArrowUpRight,
  Download,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CvStudio } from './components/CvStudio';
import { DesignLightbox } from './components/DesignLightbox';
import { PortfolioHeader } from './components/PortfolioHeader';
import { ProjectLightbox } from './components/ProjectLightbox';
import {
  DesignWorkItem,
  EXPERIENCES,
  GRAPHIC_DESIGNS,
  KPI_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from './data/profileData';
import { downloadCvPdf } from './utils/generateCvPdf';

type WorkFilter = 'all' | 'shopify' | 'web';

export default function App() {
  const [activeMode, setActiveMode] = useState<'portfolio' | 'cv'>('portfolio');
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignWorkItem | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [portraitImgFailed, setPortraitImgFailed] = useState(false);
  const [failedProjectIds, setFailedProjectIds] = useState<Record<string, boolean>>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [downloadingCv, setDownloadingCv] = useState(false);

  // Recruiter outreach form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderRole, setSenderRole] = useState('Remote Shopify Developer');
  const [senderMessage, setSenderMessage] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');

  const filteredProjects =
    workFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === workFilter);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const buildEmailContent = () => {
    const subjectText = `Opportunity for Abdulmalik Kolawole — ${senderRole}`;
    const bodyText = `Hi Abdulmalik,\n\n${
      senderMessage.trim() ||
      `We came across your portfolio and would like to connect regarding a ${senderRole} opportunity.`
    }\n\nFrom: ${senderName.trim() || 'Hiring Team'}${
      senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
    }`;

    return {
      subjectEncoded: encodeURIComponent(subjectText),
      bodyEncoded: encodeURIComponent(bodyText),
      subjectText,
      bodyText,
    };
  };

  const handleOutreachSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus('sending');
    const { subjectText } = buildEmailContent();

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim() || 'Website Visitor',
          email: senderEmail.trim() || 'not-provided@example.com',
          _replyto: senderEmail.trim() || undefined,
          _subject: subjectText,
          role: senderRole,
          message:
            senderMessage.trim() ||
            `Inquiry regarding ${senderRole} opportunity.`,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitStatus('sent');
      setSenderName('');
      setSenderEmail('');
      setSenderMessage('');
    } catch {
      setSubmitStatus('fallback');
    }
  };

  const handleModeSwitch = (mode: 'portfolio' | 'cv') => {
    setActiveMode(mode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDirectDownloadCv = async () => {
    setDownloadingCv(true);
    try {
      await downloadCvPdf({
        template: 'executive',
        accent: 'cobalt',
        showAvailability: true,
        includePhoto: true,
      });
    } finally {
      setDownloadingCv(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#f8f9fa] text-slate-900 flex flex-col">
      <PortfolioHeader
        activeMode={activeMode}
        onToggleMode={handleModeSwitch}
        onNavigateSection={handleNavigateSection}
      />

      {activeMode === 'cv' ? (
        <main className="flex-1">
          <CvStudio />
        </main>
      ) : (
        <main className="flex-1">
          {/* HERO SPLIT SECTION */}
          <section className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Typographic Hierarchy */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
                <div className="space-y-5">
                  <p className="text-xs font-medium text-slate-500">
                    {PROFILE.location}
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-800">{PROFILE.availability}</span>
                  </p>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-slate-900 leading-[1.06] max-w-2xl">
                    {PROFILE.headline}
                  </h1>

                  <p className="text-sm sm:text-base font-medium text-blue-600">
                    {PROFILE.targetRoles.join('  ·  ')}
                  </p>

                  <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                    {PROFILE.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    disabled={downloadingCv}
                    onClick={handleDirectDownloadCv}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-blue-600 disabled:opacity-60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <Download className="h-4 w-4" />
                    {downloadingCv ? 'Preparing PDF...' : 'Download CV (PDF)'}
                  </button>
                </div>
              </div>

              {/* Right Column: Authentic Retail & Laptop Photo */}
              <div className="lg:col-span-5">
                <div className="relative h-80 sm:h-[420px] lg:h-full min-h-[380px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                  {!heroImgFailed ? (
                    <img
                      src={PROFILE.retailPhoto}
                      alt="Abdulmalik Kolawole on the retail floor with his laptop"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover object-[50%_25%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-8 text-center text-white">
                      <Layers className="h-10 w-10 text-blue-400 mb-3" />
                      <p className="font-display text-lg font-semibold">
                        Shopify &amp; E-Commerce Systems
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 text-white">
                    <p className="text-xs font-medium text-slate-200">
                      {PROFILE.name} · Retail Operations &amp; Shopify Systems
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FULL-WIDTH 4-COLUMN KPI PROOF STRIP BELOW HERO SPLIT */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-slate-200 py-6">
              {KPI_HIGHLIGHTS.map((kpi) => (
                <div key={kpi.label} className="space-y-1 pr-4">
                  <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {kpi.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">{kpi.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* EDITORIAL MARQUEE SECTION DIVIDER */}
          <div
            aria-hidden="true"
            className="overflow-hidden border-y border-slate-200 bg-white py-3 text-xs font-medium text-slate-500 select-none"
          >
            <div className="animate-marquee gap-8 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8 pr-8">
                  <span>Shopify store administration</span>
                  <span>·</span>
                  <span>Inventory control &amp; reconciliation</span>
                  <span>·</span>
                  <span>Website &amp; web-app systems</span>
                  <span>·</span>
                  <span>Graphic design &amp; brand identity</span>
                  <span>·</span>
                  <span>AI tools &amp; workflow optimization</span>
                  <span>·</span>
                  <span>Building Shop Link</span>
                  <span>·</span>
                </div>
              ))}
            </div>
          </div>

          {/* SELECTED WORK & PROJECTS BENTO GRID */}
          <section id="work" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-medium text-blue-600 mb-2">Selected Work</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Projects &amp; Storefront Work
                </h2>
              </div>

              {/* Interactive Filter Segmented Control */}
              <div
                className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto"
                role="tablist"
                aria-label="Filter projects"
              >
                {(
                  [
                    { id: 'all', label: 'All Work' },
                    { id: 'shopify', label: 'Shopify & Ops' },
                    { id: 'web', label: 'Web Systems' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={workFilter === tab.id}
                    onClick={() => setWorkFilter(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      workFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const isFeatured = project.featured && workFilter === 'all';
                const imgBroken = failedProjectIds[project.id];

                return (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-400 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isFeatured ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div>
                      {project.image && !imgBroken ? (
                        <div
                          className={`w-full overflow-hidden bg-slate-100 ${
                            isFeatured ? 'aspect-[16/9] max-h-80' : 'aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedProjectIds((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] w-full bg-slate-900 p-6 flex flex-col justify-between text-white">
                          <span className="text-xs font-mono text-slate-400">
                            {project.timeframe}
                          </span>
                          <div>
                            <p className="font-display text-xl font-bold leading-snug">
                              {project.role}
                            </p>
                            <p className="mt-2 text-xs text-slate-300">
                              {project.stack.join(' · ')}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.timeframe}</span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                      <span className="text-slate-500 truncate max-w-[75%]">
                        {project.stack.slice(0, 3).join(' · ')}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-slate-900 group-hover:text-blue-600 whitespace-nowrap shrink-0">
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* ADDITIONAL CREATIVE WORK (SUBTLE / NON-BOLD) */}
            <div className="mt-16 pt-12 border-t border-slate-200">
              <div className="max-w-2xl mb-8">
                <p className="text-xs text-slate-500 mb-1.5">
                  Additional Creative Work
                </p>
                <h3 className="font-sans text-lg sm:text-xl font-normal tracking-tight text-slate-800">
                  Graphic design, brand marks, and promotional flyers
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Alongside my Shopify and web development work, I also design logos, event posters, and storefront graphics.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {GRAPHIC_DESIGNS.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setSelectedDesign(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDesign(item);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      item.wide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`w-full overflow-hidden border-b border-slate-100 ${item.surfaceBg} ${
                        item.wide ? 'aspect-[2/1] lg:aspect-auto lg:flex-1 p-4 sm:p-6' : 'aspect-square'
                      } ${item.fitMode === 'contain' && !item.wide ? 'p-7' : ''}`}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.02] ${
                          item.fitMode === 'contain'
                            ? 'object-contain'
                            : 'object-cover object-top'
                        }`}
                      />
                    </div>

                    <div className="p-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500 truncate">
                          {item.discipline} · {item.client}
                        </p>
                        <h4 className="font-sans text-sm font-normal text-slate-800 group-hover:text-blue-600 transition-colors truncate mt-0.5">
                          {item.title}
                        </h4>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* PROFESSIONAL EXPERIENCE & EDUCATION */}
          <section
            id="experience"
            className="border-t border-slate-200 bg-white py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid gap-12 lg:grid-cols-12">
                {/* Left Column Header, Portrait & Education */}
                <div className="lg:col-span-4 space-y-8">
                  {!portraitImgFailed && (
                    <div className="w-44 sm:w-52 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                      <img
                        src={PROFILE.portraitPhoto}
                        alt={`Studio portrait of ${PROFILE.name}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitImgFailed(true)}
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-medium text-blue-600 mb-2">
                      Experience &amp; Education
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                      5+ years in retail, sales, and store operations.
                    </h2>
                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      Hands-on experience driving sales, managing daily inventory, and keeping Shopify storefronts accurate—backed by a Computer Science degree.
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-6">
                    <p className="text-xs font-medium text-slate-500 mb-2">Education</p>
                    <p className="font-display text-lg font-bold text-slate-900">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {PROFILE.education.institution}
                    </p>
                    <p className="font-mono tabular-nums text-xs text-slate-500 mt-1">
                      Graduated {PROFILE.education.year}
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-6 flex flex-col items-start gap-2.5">
                    <p className="text-sm font-medium text-slate-900">
                      Need a formatted PDF copy?
                    </p>
                    <button
                      type="button"
                      disabled={downloadingCv}
                      onClick={handleDirectDownloadCv}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      {downloadingCv ? 'Preparing PDF...' : 'Download CV (PDF)'}
                    </button>
                  </div>
                </div>

                {/* Right Column Experience Timeline */}
                <div className="lg:col-span-8 divide-y divide-slate-200">
                  {EXPERIENCES.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className={idx === 0 ? 'pb-8' : 'py-8'}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-slate-600 mt-0.5">
                            {exp.company}
                            {exp.location ? ` · ${exp.location}` : ''}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-medium text-slate-500 shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CAPABILITIES / SKILLS MATRIX */}
          <section
            id="capabilities"
            className="border-t border-slate-200 bg-[#f8f9fa] py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-medium text-blue-600 mb-2">Core Capabilities</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  How I can help your team.
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {SKILL_GROUPS.filter((g) => g.id !== 'graphic-design').map((group, index) => (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono tabular-nums text-xs text-slate-400 mb-3">
                        0{index + 1}.
                      </p>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {group.description}
                      </p>
                    </div>

                    <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-sm text-slate-800">
                      {group.items.map((skill) => (
                        <li key={skill} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {SKILL_GROUPS.filter((g) => g.id === 'graphic-design').map((designGroup) => (
                <p
                  key={designGroup.id}
                  className="mt-6 text-xs text-slate-500 leading-relaxed"
                >
                  Additional creative skills: {designGroup.items.join(' · ')}
                </p>
              ))}
            </div>
          </section>

          {/* CONTACT & RECRUITER OUTREACH SECTION */}
          <section
            id="contact"
            className="border-t border-slate-200 bg-white py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid gap-12 lg:grid-cols-12 items-start">
                {/* Left Column Direct Details */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <p className="text-xs font-medium text-blue-600 mb-2">Get in Touch</p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                      Looking for a reliable Shopify or web specialist?
                    </h2>
                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      Available immediately for remote roles, Shopify store administration, inventory workflow setup, and e-commerce web builds.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="font-medium text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, 'email')}
                        className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        {copiedField === 'email' ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                        <a
                          href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                          className="font-mono tabular-nums font-medium text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.phone, 'phone')}
                        className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        {copiedField === 'phone' ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
                      <span>{PROFILE.location} · Open to Remote Worldwide</span>
                    </div>
                  </div>
                </div>

                {/* Right Column Inquiry Form */}
                <form
                  onSubmit={handleOutreachSubmit}
                  className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#f8f9fa] p-6 sm:p-8 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="recruiter-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Your Name or Company
                      </label>
                      <input
                        id="recruiter-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (submitStatus !== 'idle') setSubmitStatus('idle');
                        }}
                        placeholder="e.g. Sarah Chen, Commerce Labs"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="recruiter-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Your Email Address
                      </label>
                      <input
                        id="recruiter-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (submitStatus !== 'idle') setSubmitStatus('idle');
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="target-role"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Role / Inquiry Type
                    </label>
                    <select
                      id="target-role"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      <option value="Remote Shopify Developer">Remote Shopify Developer</option>
                      <option value="E-Commerce Web Developer">E-Commerce Web Developer</option>
                      <option value="Shopify Technical Specialist">Shopify Technical Specialist</option>
                      <option value="Brand & Graphic Designer">Brand &amp; Graphic Designer</option>
                      <option value="Project Links Request">Request Website / Portfolio Links</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="recruiter-message"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="recruiter-message"
                      rows={4}
                      required
                      value={senderMessage}
                      onChange={(e) => {
                        setSenderMessage(e.target.value);
                        if (submitStatus !== 'idle') setSubmitStatus('idle');
                      }}
                      placeholder="Share details about the role, store stack, or interview times..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitStatus === 'sending'}
                      className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-600 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" />
                      {submitStatus === 'sending' ? 'Sending...' : 'Compose Email to Abdulmalik'}
                    </button>

                    <div className="flex items-center gap-4 text-xs font-medium">
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${buildEmailContent().subjectEncoded}&body=${buildEmailContent().bodyEncoded}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-blue-600 underline-offset-4 hover:underline transition-colors"
                      >
                        Open in Gmail
                      </a>
                      <a
                        href={`mailto:${PROFILE.email}?subject=${buildEmailContent().subjectEncoded}&body=${buildEmailContent().bodyEncoded}`}
                        className="text-slate-600 hover:text-blue-600 underline-offset-4 hover:underline transition-colors"
                      >
                        Default Mail App
                      </a>
                    </div>
                  </div>

                  {submitStatus === 'sent' && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 leading-relaxed">
                      Message sent to <span className="font-semibold">{PROFILE.email}</span>. If this is your first submission on a new domain, check your inbox once to confirm the FormSubmit activation link so all future messages arrive automatically.
                    </div>
                  )}

                  {submitStatus === 'fallback' && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 leading-relaxed">
                      Direct form delivery could not connect from this browser. Use <span className="font-semibold">Open in Gmail</span> or <span className="font-semibold">Default Mail App</span> above to send your pre-filled message directly to {PROFILE.email}.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="no-print border-t border-slate-200 bg-[#f8f9fa] py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleModeSwitch(activeMode === 'portfolio' ? 'cv' : 'portfolio')}
              className="font-medium text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              {activeMode === 'portfolio' ? 'View & Download CV' : 'View Portfolio Website'}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-slate-900 transition-colors"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODALS */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <DesignLightbox
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
      />
    </div>
  );
}
