import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { AmbientFieldScene } from '../components/three/AmbientFieldScene';
import {
  LUXURY_EASE,
  PageShell,
  Reveal,
  SectionEyebrow,
} from '../components/common/MotionPrimitives';
import { ProjectVisualPreview } from '../components/common/ProjectVisualPreview';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCaseStudy,
  ProjectCategory,
} from '../data/projects';
import { buildWhatsAppUrl } from '../data/studio';

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const slug = searchParams.get('case');
    if (slug) {
      const match = PROJECTS.find((p) => p.slug === slug);
      setSelectedProject(match ?? null);
    } else {
      setSelectedProject(null);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSearchParams({});
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, setSearchParams]);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const openCaseStudy = (project: ProjectCaseStudy) => {
    setSelectedProject(project);
    setSearchParams({ case: project.slug });
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    setSearchParams({});
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[rgba(214,180,106,0.18)] pt-36 pb-20 lg:pt-44 lg:pb-24">
        <AmbientFieldScene />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="PORTFOLIO" label="Curated Case Studies" />
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] text-[#F5F0E6] sm:text-6xl">
              Architectural Software &amp; Luxury Digital Flagships.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A6A6] sm:text-lg">
              Representative digital commissions demonstrating our command of Three.js WebGL,
              enterprise systems, editorial commerce, and brand design.
            </p>
          </Reveal>

          {/* Category Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-sm px-4 py-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#D6B46A] text-[#090909] shadow-gold-glow'
                      : 'border border-[rgba(214,180,106,0.22)] bg-[#141414] text-[#A6A6A6] hover:border-[rgba(214,180,106,0.5)] hover:text-[#F5F0E6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Portfolio Grid */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div layout className="grid gap-8 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="gold-border-card group overflow-hidden rounded-sm"
                >
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="block w-full text-left focus:outline-none"
                  >
                    <ProjectVisualPreview project={project} />
                    <div className="p-8">
                      <div className="flex items-center justify-between font-manrope text-[11px] uppercase tracking-[0.22em] text-[#A88A4A]">
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>
                      <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F0E6] transition-colors group-hover:text-[#D6B46A]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                        {project.summary}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[rgba(214,180,106,0.14)] py-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-display text-lg font-semibold text-[#D6B46A]">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#A6A6A6]">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-sm border border-[rgba(216,216,216,0.14)] bg-[#111111] px-2.5 py-1 font-manrope text-[10px] uppercase tracking-[0.14em] text-[#D8D8D8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
                          <span>Case Study</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090909]/88 p-4 backdrop-blur-xl sm:p-6"
            onClick={closeCaseStudy}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm"
            >
              <div className="sticky top-0 z-40 flex items-center justify-between border-b border-[rgba(214,180,106,0.18)] bg-[#0E0E0E]/95 px-6 py-3.5 backdrop-blur-md">
                <span className="font-manrope text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D6B46A]">
                  Case Study Dossier · {selectedProject.client}
                </span>
                <button
                  type="button"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.35)] bg-[#141414] text-[#F5F0E6] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ProjectVisualPreview project={selectedProject} compact />

              <div className="p-8 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 font-manrope text-[11px] uppercase tracking-[0.22em] text-[#D6B46A]">
                  <span>{selectedProject.client}</span>
                  <span>·</span>
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <h2
                  id="case-study-title"
                  className="mt-3 font-display text-2xl font-semibold text-[#F5F0E6] sm:text-3xl"
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#D8D8D8]">
                  {selectedProject.summary}
                </p>

                <div className="mt-7 grid gap-6 border-y border-[rgba(214,180,106,0.16)] py-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
                      The Challenge
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B46A]">
                      Engineering Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6A6A6]">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-sm border border-[rgba(214,180,106,0.18)] bg-[#121212] p-4"
                    >
                      <p className="font-display text-xl font-semibold text-[#D6B46A]">
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs text-[#A6A6A6]">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to={`/contact?project=${encodeURIComponent(selectedProject.title)}`}
                    className="btn-champagne inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-xs"
                  >
                    <span>Commission Similar Build</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello BUGBASH STUDIOS LLP, I liked the "${selectedProject.title}" case study and want to build something similar.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-obsidian-gold inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                    <span>Discuss via WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
