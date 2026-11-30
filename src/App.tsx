import React, { useEffect, useRef, useState } from 'react';
import {
  ClockIcon,
  DiscIcon,
  DocumentIcon,
  EnvelopeIcon,
  FolderIcon,
  GlobeIcon,
  MagnifierIcon,
  NavOrbIcon,
  SendMailButtonIcon,
  SkillIcon,
  UserGlassIcon,
} from './components/PortalIcons';
import { ProjectModal } from './components/ProjectModal';
import { ResilientImage } from './components/ResilientImage';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  LANGUAGES,
  PORTFOLIO_IMAGES,
  ProjectCaseStudy,
  SKILL_TABS,
  SectionId,
  SkillCategoryKey,
} from './data/portfolioData';

const NAV_ITEMS: {
  id: SectionId;
  label: string;
  renderIcon: () => React.ReactNode;
}[] = [
  { id: 'overview', label: 'Overview', renderIcon: () => <UserGlassIcon /> },
  { id: 'featured', label: 'Featured Work', renderIcon: () => <FolderIcon /> },
  { id: 'experience', label: 'Experience', renderIcon: () => <ClockIcon /> },
  { id: 'skills', label: 'Skills', renderIcon: () => <DiscIcon /> },
  { id: 'contact', label: 'Contact', renderIcon: () => <EnvelopeIcon /> },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [activeSkillTab, setActiveSkillTab] = useState<SkillCategoryKey>('analytics');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const tabButtonRefs = useRef<Record<SkillCategoryKey, HTMLButtonElement | null>>({
    analytics: null,
    tools: null,
    soft: null,
  });

  const emailMirrorRef = useRef<HTMLDivElement | null>(null);
  const manualNavLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const sectionIds: SectionId[] = ['overview', 'featured', 'experience', 'skills', 'contact'];
    let rafId = 0;

    const syncActiveSection = () => {
      if (Date.now() < manualNavLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      let current: SectionId = 'overview';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncActiveSection);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    syncActiveSection();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    manualNavLockUntilRef.current = Date.now() + 700;
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSkillTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % SKILL_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + SKILL_TABS.length) % SKILL_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = SKILL_TABS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextKey = SKILL_TABS[nextIndex].key;
      setActiveSkillTab(nextKey);
      tabButtonRefs.current[nextKey]?.focus();
    }
  };

  const handleProjectInquire = (projectTitle: string) => {
    setSelectedProject(null);
    setMessageBody(`Hi Athari, I would love to learn more about your work on "${projectTitle}" and discuss internship opportunities.`);
    setFormSubmitted(false);
    manualNavLockUntilRef.current = Date.now() + 700;
    setActiveSection('contact');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) return;
    setFormSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('athariknight@gmail.com');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted frames; mailto link remains available
    }
  };

  const mailtoHref = `mailto:athariknight@gmail.com?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${senderName || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${senderName}\nEmail: ${senderEmail}\n\n${messageBody}`
  )}`;

  return (
    <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* 2000s Portal Top Chassis & Tabbed Navbar */}
      <header className="y2k-window bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
        {/* Top Hardware Status Bar */}
        <div className="y2k-bezel px-gutter-md py-gutter-xs border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <NavOrbIcon />
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface">
              ATHARI // PORTFOLIO PORTAL
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
              <span className="w-2 h-2 rounded-full bg-light-primary-container inline-block" aria-hidden="true" />
              <span className="font-label text-label-sm text-light-on-surface">
                Bali, Indonesia · Seeking Internship
              </span>
            </span>
          </div>
        </div>

        {/* Folder-Tab Navbar */}
        <nav
          aria-label="Primary navigation"
          className="y2k-titlebar px-gutter-md pt-gutter-sm border-b border-light-outline-variant flex flex-wrap items-end justify-between gap-gutter-sm"
        >
          <div className="flex flex-wrap items-end gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavigate(e, item.id)}
                  className={
                    isActive
                      ? 'nav-tab-active inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-t border border-b-0 border-light-outline-variant bg-light-surface-container-lowest text-light-primary -mb-px whitespace-nowrap shrink-0'
                      : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-t border border-b-0 border-light-outline-variant bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition duration-state-change ease-state-change whitespace-nowrap shrink-0'
                  }
                >
                  {item.renderIcon()}
                  <span className="font-label text-label-lg">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pb-gutter-xs hidden sm:flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">SYS.REV 2026.11</span>
          </div>
        </nav>
      </header>

      {/* Main 2000s Portal Showcase */}
      <main className="flex flex-col gap-gutter-lg">
        {/* TOP SUMMARY ROW: Profile Snapshot & Languages aligned cleanly across the full width */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Profile Snapshot */}
          <section className="md:col-span-7 y2k-window bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
            <header className="y2k-titlebar px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary-container inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-light-on-surface">Profile Snapshot</span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">ID_01</span>
            </header>
            <div className="p-gutter-md flex items-center gap-gutter-md text-left flex-1">
              <div className="p-1 bg-light-surface-container border border-light-outline-variant rounded-sm shrink-0">
                <ResilientImage
                  src={PORTFOLIO_IMAGES.portrait}
                  alt="Portrait of Athari"
                  fallbackLabel="Athari"
                  className="w-16 h-16 aspect-square object-cover rounded-sm block"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-light-on-surface leading-tight">Athari</h2>
                  <span className="font-label text-label-sm text-light-primary font-semibold">
                    Open for Internship
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Business Technology &amp; AI Innovation Student at PIB College, Bali.
                </p>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5 font-label text-label-sm text-light-on-surface-variant">
                  <span>Bali, Indonesia</span>
                  <span aria-hidden="true">·</span>
                  <span>Data Analytics &amp; AI</span>
                </div>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section className="md:col-span-5 y2k-window bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
            <header className="y2k-titlebar px-gutter-md py-gutter-xs border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <GlobeIcon className="w-4 h-4 shrink-0" />
                <span className="font-label text-label-sm uppercase text-light-on-surface">Languages</span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">4 SPOKEN</span>
            </header>
            <div className="p-gutter-md grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm text-left flex-1 content-center">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-baseline justify-between gap-gutter-xs border-b border-light-surface-container pb-1"
                >
                  <span className="font-body text-body-md font-semibold text-light-on-surface">{lang.name}</span>
                  <span className="font-label text-label-sm text-light-secondary whitespace-nowrap">{lang.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

          {/* HERO SECTION */}
          <section
            id="overview"
            className="y2k-window bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden scroll-mt-4"
          >
            <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  01 // Welcome &amp; Value Proposition
                </span>
              </div>
              <span className="font-label text-label-sm text-light-secondary">ASPIRING DATA ANALYST</span>
            </header>

            <div className="relative overflow-hidden bg-light-secondary-container">
              <ResilientImage
                src={PORTFOLIO_IMAGES.heroPaperBlue}
                alt=""
                ariaHidden
                className="absolute inset-0 w-full h-full object-cover opacity-75 mix-blend-multiply pointer-events-none select-none"
              />
              <div
                className="absolute inset-0 bg-gradient-to-br from-light-surface-container-highest/65 via-light-secondary-container/60 to-light-inverse-primary/65 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 y2k-scanline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md text-left">
                <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-lowest/90 border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-secondary-container">
                    BUSINESS TECHNOLOGY &amp; AI INNOVATION
                  </span>
                </div>

                <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-left text-balance">
                  Turning raw web &amp; review data into clear business decisions.
                </h1>

                <p className="font-body text-body-lg text-light-on-surface text-left max-w-prose text-pretty">
                  I am Athari, a Business Technology and AI Innovation student in Bali with hands-on experience in
                  spreadsheet analytics, large-scale data collection with Apify scrapers, and sentiment analysis. I am
                  seeking a business technology internship where I can apply analytical rigor and keep learning.
                </p>

                {/* Single Primary CTA in Hero View */}
                <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                  <a
                    href="#featured"
                    onClick={(e) => handleNavigate(e, 'featured')}
                    className="aero-gloss-primary inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-primary text-light-on-primary transition duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-lg">Explore Featured Work</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M5 12H19M13 6L19 12L13 18" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => handleNavigate(e, 'contact')}
                    className="font-label text-label-lg text-light-primary hover:underline px-gutter-sm py-gutter-xs whitespace-nowrap shrink-0"
                  >
                    Contact Athari →
                  </a>
                </div>
              </div>
            </div>

            {/* Recessed Telemetry Bar */}
            <div className="bg-light-surface-container-low border-t border-light-outline-variant px-gutter-lg py-gutter-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-md text-left">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">CORE ANALYTICS</span>
                <span className="font-title text-title-md text-light-on-surface">Apify · Excel · Python</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">LEADERSHIP REACH</span>
                <span className="font-title text-title-md text-light-on-surface tabular-nums">30+ Campus Sponsors</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant">COMMUNICATION</span>
                <span className="font-title text-title-md text-light-on-surface">4 Languages Spoken</span>
              </div>
            </div>
          </section>

          {/* FEATURE SECTION: FEATURED PROJECTS */}
          <section
            id="featured"
            className="y2k-window bg-light-secondary-container border border-light-outline-variant rounded-md overflow-hidden scroll-mt-4"
          >
            <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-gutter-xs">
                <MagnifierIcon />
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  02 // Featured Projects
                </span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">2 CASE STUDIES</span>
            </header>

            <div className="p-gutter-lg flex flex-col gap-gutter-lg bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-inverse-primary/60">
              {FEATURED_PROJECTS.map((project) => (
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
                  aria-label={`Inspect case study: ${project.title}`}
                  className="y2k-titlebar border border-light-outline-variant rounded-md overflow-hidden grid grid-cols-1 md:grid-cols-12 cursor-pointer transition duration-state-change ease-state-change hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div
                    className={`md:col-span-4 ${project.imageContainerBg} border-b md:border-b-0 md:border-r border-light-outline-variant flex items-center justify-center overflow-hidden min-h-[180px]`}
                  >
                    <ResilientImage
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className={
                        project.imageFit === 'contain'
                          ? 'w-full h-full object-contain p-gutter-sm block'
                          : 'w-full h-full object-cover object-center block'
                      }
                    />
                  </div>

                  <div className="md:col-span-8 p-gutter-lg flex flex-col justify-between gap-gutter-sm text-left">
                    <div className="flex flex-col gap-gutter-xs text-left">
                      <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                        <h3 className="font-headline text-headline-md text-light-on-surface">{project.title}</h3>
                        <span className="font-label text-label-sm text-light-secondary">{project.category}</span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-left text-pretty">
                        {project.summary}
                      </p>
                    </div>
                    <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-xs">
                      <div className="flex flex-wrap items-center gap-gutter-xs">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`font-label text-label-sm px-gutter-sm py-0.5 rounded-sm ${project.tagBgClass} border border-light-outline-variant text-light-on-surface`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="font-label text-label-sm text-light-primary">
                        Inspect details →
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* EXPERIENCE & EDUCATION SECTION */}
          <section
            id="experience"
            className="y2k-window bg-light-secondary-container border border-light-outline-variant rounded-md overflow-hidden scroll-mt-4"
          >
            <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-gutter-xs">
                <DocumentIcon />
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  03 // Leadership &amp; Education
                </span>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">TRACK RECORD</span>
            </header>

            <div className="p-gutter-lg flex flex-col gap-gutter-lg text-left bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-inverse-primary/60">
              {/* Organisational Experience */}
              <div className="flex flex-col gap-gutter-md text-left">
                <h2 className="font-headline text-headline-md text-light-on-surface">Organisational Experience</h2>

                <div className="flex flex-col gap-gutter-md">
                  {EXPERIENCE_ITEMS.map((exp) => (
                    <div
                      key={exp.role}
                      className="y2k-titlebar p-gutter-md rounded-sm border border-light-outline-variant flex flex-col gap-gutter-xs text-left"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                        <h3 className="font-title text-title-md text-light-on-surface">{exp.role}</h3>
                        <span
                          className={`font-label text-label-sm ${
                            exp.badgeTone === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                          } ${exp.tabular ? 'tabular-nums' : ''}`}
                        >
                          {exp.badge}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-left">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="border-t border-light-outline-variant pt-gutter-lg flex flex-col gap-gutter-md text-left">
                <h2 className="font-headline text-headline-md text-light-on-surface">Education</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div
                      key={edu.institution}
                      className="y2k-titlebar p-gutter-md rounded-sm border border-light-outline-variant flex flex-col gap-gutter-xs text-left"
                    >
                      <span
                        className={`font-label text-label-sm ${
                          edu.periodTone === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                        }`}
                      >
                        {edu.period}
                      </span>
                      <h3 className="font-title text-title-md text-light-on-surface">{edu.institution}</h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-left">{edu.degree}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SKILLS & TOOLS SECTION (Interactive 2000s Folder Tabs) */}
          <section
            id="skills"
            className="y2k-window bg-light-secondary-container border border-light-outline-variant rounded-md overflow-hidden scroll-mt-4"
          >
            <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-light-on-surface">
                04 // Technical Toolkit &amp; Skills
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">INTERACTIVE TABS</span>
            </header>

            <div className="p-gutter-lg bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-inverse-primary/60">
              <div className="w-full">
                <div
                  role="tablist"
                  aria-label="Skill categories"
                  className="flex flex-wrap items-end gap-gutter-xs border-b border-light-outline-variant"
                >
                  {SKILL_TABS.map((tab, idx) => {
                    const isSelected = activeSkillTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        ref={(el) => {
                          tabButtonRefs.current[tab.key] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`tab-${tab.key}`}
                        aria-selected={isSelected}
                        aria-controls={`panel-${tab.key}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveSkillTab(tab.key)}
                        onKeyDown={(e) => handleSkillTabKeyDown(e, idx)}
                        className={
                          isSelected
                            ? 'skill-tab px-gutter-md py-gutter-sm rounded-t border border-b-0 border-light-outline-variant y2k-titlebar text-light-primary -mb-px cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                            : 'skill-tab px-gutter-md py-gutter-sm rounded-t border border-b-0 border-light-outline-variant bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary'
                        }
                      >
                        <span className="font-label text-label-lg">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {SKILL_TABS.map((tab) => {
                  const isActive = activeSkillTab === tab.key;
                  return (
                    <div
                      key={tab.key}
                      role="tabpanel"
                      id={`panel-${tab.key}`}
                      aria-labelledby={`tab-${tab.key}`}
                      tabIndex={0}
                      hidden={!isActive}
                      className="skill-panel p-gutter-lg y2k-titlebar border border-t-0 border-light-outline-variant rounded-b-md text-left"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                        {tab.items.map((skill) => (
                          <div
                            key={skill.id}
                            className="p-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-gutter-md"
                          >
                            <div
                              className="w-11 h-11 shrink-0 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center p-1"
                              aria-hidden="true"
                            >
                              <SkillIcon iconKey={skill.iconKey} />
                            </div>
                            <div className="flex flex-col text-left">
                              <span className="font-title text-title-md text-light-on-surface block">
                                {skill.title}
                              </span>
                              <span className="font-body text-body-md text-light-on-surface-variant">
                                {skill.subtitle}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CONTACT & CTA SECTION */}
          <section
            id="contact"
            className="y2k-window bg-light-secondary-container border border-light-outline-variant rounded-md overflow-hidden scroll-mt-4"
          >
            <header className="y2k-titlebar px-gutter-md py-gutter-sm border-b border-light-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-gutter-xs">
                <EnvelopeIcon />
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  05 // Drop a Line — Internship &amp; Project Inquiries
                </span>
              </div>
              <span className="font-label text-label-sm text-light-secondary">DIRECT</span>
            </header>

            <div className="p-gutter-lg bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-inverse-primary/60 grid grid-cols-1 md:grid-cols-12 gap-gutter-lg text-left">
              <div className="md:col-span-5 flex flex-col gap-gutter-md text-left">
                <h2 className="font-headline text-headline-md text-light-on-surface">Let us connect</h2>
                <p className="font-body text-body-md text-light-on-surface text-left text-pretty">
                  Available for Business Technology and Data Analyst internships. Reach out directly via email, phone,
                  or the message form.
                </p>
                <div className="p-gutter-md rounded-sm y2k-titlebar border border-light-outline-variant flex flex-col gap-gutter-sm text-left">
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant block">EMAIL</span>
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <a
                        href="mailto:athariknight@gmail.com"
                        className="font-body text-body-md font-semibold text-light-primary hover:underline"
                      >
                        athariknight@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="aero-bevel-secondary px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant font-label text-label-sm text-light-on-surface cursor-pointer"
                      >
                        {emailCopied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant block">PHONE</span>
                    <a
                      href="tel:+6287887996565"
                      className="font-body text-body-md text-light-on-surface tabular-nums hover:underline"
                    >
                      +62 878 8799 6565
                    </a>
                  </div>
                  <div>
                    <span className="font-label text-label-sm text-light-on-surface-variant block">BASE</span>
                    <span className="font-body text-body-md text-light-on-surface">Bali, Indonesia</span>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="md:col-span-7 y2k-titlebar p-gutter-md rounded-md border border-light-outline-variant flex flex-col gap-gutter-md text-left"
              >
                <label className="flex flex-col gap-gutter-xs text-left">
                  <span className="font-label text-label-lg text-light-on-surface">Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formSubmitted) setFormSubmitted(false);
                    }}
                    className="y2k-input w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs text-left">
                  <span className="font-label text-label-lg text-light-on-surface">Email Address</span>
                  <div className="relative y2k-input w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary-container/20 overflow-hidden">
                    <div
                      ref={emailMirrorRef}
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute inset-0 px-gutter-md py-gutter-sm font-body text-body-md flex items-center overflow-hidden whitespace-pre"
                    >
                      <span className="invisible">{senderEmail}</span>
                      <span className="text-light-outline">
                        {senderEmail === ''
                          ? 'yourname@example.com'
                          : !senderEmail.includes('@') && senderEmail.length <= 28
                            ? '@example.com'
                            : senderEmail.endsWith('@') && senderEmail.length <= 28
                              ? 'example.com'
                              : ''}
                      </span>
                    </div>
                    <input
                      type="email"
                      inputMode="email"
                      required
                      aria-label="Email Address"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (emailMirrorRef.current) {
                          emailMirrorRef.current.scrollLeft = e.currentTarget.scrollLeft;
                        }
                        if (formSubmitted) setFormSubmitted(false);
                      }}
                      onScroll={(e) => {
                        if (emailMirrorRef.current) {
                          emailMirrorRef.current.scrollLeft = e.currentTarget.scrollLeft;
                        }
                      }}
                      className="relative z-10 w-full px-gutter-md py-gutter-sm bg-transparent border-0 font-body text-body-md text-light-on-surface focus:ring-0 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs text-left">
                  <span className="font-label text-label-lg text-light-on-surface">Message</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="Write your internship or project inquiry here..."
                    value={messageBody}
                    onChange={(e) => {
                      setMessageBody(e.target.value);
                      if (formSubmitted) setFormSubmitted(false);
                    }}
                    className="y2k-input w-full px-gutter-md py-gutter-sm rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container/20 focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                  <button
                    type="submit"
                    className="aero-gloss-primary inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded border border-light-primary text-light-on-primary transition duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                  >
                    <SendMailButtonIcon />
                    <span className="font-label text-label-lg">Send Message</span>
                  </button>

                  {formSubmitted && (
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-primary">
                        Message ready — thank you for reaching out.
                      </span>
                      <a
                        href={mailtoHref}
                        className="aero-bevel-secondary px-gutter-sm py-0.5 rounded-sm border border-light-outline-variant font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0"
                      >
                        Open in Mail App →
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </section>
      </main>

      {/* 2000s Portal Footer */}
      <footer className="y2k-window bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm text-light-on-surface-variant">
          ATHARI · PERSONAL PORTFOLIO · BALI, INDONESIA
        </span>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleProjectInquire}
      />
    </div>
  );
}
