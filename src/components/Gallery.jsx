import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, MessageSquare, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_CATEGORIES, COMPANY_INFO } from '../data/companyData';
import { PROJECTS } from '../data/projects';
import { ProjectPreviewModal } from './ProjectPreviewModal';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';
import {
  defaultViewport,
  fadeUpVariant,
  staggerContainer,
} from '../utils/motion';

/**
 * Portfolio & Gallery component ("Our Featured Portfolio & Systems") showcasing
 * the live interactive demos from `src/data/projects.js` at the start of the grid,
 * followed by Nebula Infinite's verified client projects.
 *
 * Clicking a live demo card opens the 80%-width `ProjectPreviewModal`; clicking a
 * static showcase card opens the existing image & details `Modal`.
 *
 * @returns {JSX.Element}
 */
export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);

  /** Single source of truth: pull live interactive demos directly from `PROJECTS`. */
  const liveDemoProjects = PROJECTS.filter((project) => project.hasLiveDemo && project.demoUrl);
  const portfolioItems = [...liveDemoProjects, ...GALLERY_ITEMS];

  /**
   * Filter combined portfolio items using multi-category matching so multi-domain
   * live systems appear accurately under every relevant category tab.
   */
  const filteredItems =
    activeCategory === 'All Projects'
      ? portfolioItems
      : portfolioItems.filter(
          (item) =>
            item.categories?.includes(activeCategory) || item.category === activeCategory
        );

  /**
   * Route card clicks to the interactive iframe modal for live demos,
   * or to the static detail modal for verified client screenshots.
   *
   * @param {Object} item - Selected portfolio or gallery item
   */
  const handleCardClick = (item) => {
    if (item.hasLiveDemo && item.demoUrl) {
      setPreviewProject(item);
    } else {
      setSelectedProject(item);
    }
  };

  return (
    <motion.section
      id="gallery"
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className="relative py-24 bg-slate-50/50 dark:bg-brand-surface/40 overflow-hidden transition-colors duration-300"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          variants={fadeUpVariant}
          className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center"
        >
          <div className="relative z-10 inline-flex items-center justify-center mb-3 sm:mb-4">
            <Badge variant="cyan" pulse={true} className="relative z-10">
              Proven Track Record
            </Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-text font-display tracking-tight">
            Our Featured{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-sky-500 to-blue-600 dark:from-brand-cyan dark:to-blue-400 bg-clip-text text-transparent">
              Portfolio & Systems
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-textSecondary leading-relaxed">
            Explore live production builds spanning enterprise ERPs, high-throughput retail POS terminals,
            responsive e-commerce ecosystems, and cross-platform mobile apps.
          </p>
        </motion.div>

        {/* Filter Category Tabs */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <motion.button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 focus:outline-none ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-brand-cyan dark:to-blue-500 text-white dark:text-slate-950 shadow-[0_4px_20px_rgba(2,132,199,0.25)] dark:shadow-[0_0_20px_rgba(0,242,254,0.35)]'
                    : 'bg-white dark:bg-brand-surface border border-slate-200 dark:border-brand-border text-brand-textSecondary hover:text-brand-text hover:border-cyan-500/40 shadow-xs'
                }`}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          variants={staggerContainer(0.06)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => {
              const imageSrc = item.thumbnail || item.image;
              const fallbackSrc = item.fallbackThumbnail || item.image?.replace('.png', '.jpg');
              const isLive = Boolean(item.hasLiveDemo && item.demoUrl);

              return (
                <motion.div
                  key={item.id}
                  layout
                  variants={fadeUpVariant}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleCardClick(item)}
                  className="group relative rounded-2xl bg-white dark:bg-brand-surface border border-slate-200 dark:border-brand-border overflow-hidden cursor-pointer hover:border-cyan-500/60 hover:shadow-[0_12px_35px_rgba(2,132,199,0.12)] dark:hover:shadow-[0_10px_35px_rgba(0,242,254,0.18)] transition-colors duration-300 flex flex-col justify-between shadow-xs select-none"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 dark:bg-slate-950">
                    <img
                      src={imageSrc}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108 group-hover:brightness-105"
                      loading="lazy"
                      onError={(e) => {
                        if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
                          e.currentTarget.src = fallbackSrc;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />

                    {/* Top overlay badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <Badge variant="blue" className="text-[10px] py-0.5">
                        {item.badge || item.category}
                      </Badge>

                      {isLive && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-emerald-500/25 text-emerald-300 border border-emerald-400/50 shadow-[0_0_12px_rgba(16,185,129,0.45)] backdrop-blur-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE DEMO
                        </span>
                      )}
                    </div>

                    {/* Hover overlay icon */}
                    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        {isLive ? <Play className="w-5 h-5 fill-current ml-0.5" /> : <Maximize2 className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {/* Text Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <h3 className="text-lg font-bold text-brand-text group-hover:text-cyan-600 dark:group-hover:text-brand-cyan transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-brand-textSecondary line-clamp-2 leading-relaxed">
                        {item.shortDescription || item.description}
                      </p>

                      {isLive && item.highlights?.length > 0 && (
                        <ul className="space-y-1 pt-1 text-[11px] text-brand-textSecondary">
                          {item.highlights.slice(0, 2).map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-brand-cyan shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.techStack?.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {item.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-brand-textSecondary border border-slate-200 dark:border-slate-800"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Tags & Action prompt */}
                    <div className="pt-3 border-t border-slate-200 dark:border-brand-border flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {(item.tags || []).slice(0, 2).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 px-2 py-0.5 rounded-md border border-cyan-200/90 dark:border-cyan-500/40"
                          >
                            {tag.startsWith('#') ? tag : `#${tag}`}
                          </span>
                        ))}
                      </div>
                      <span
                        className={`text-xs font-semibold flex items-center gap-1 shrink-0 transition-colors ${
                          isLive
                            ? 'text-cyan-700 dark:text-brand-cyan'
                            : 'text-brand-textSecondary group-hover:text-cyan-600 dark:group-hover:text-brand-cyan'
                        }`}
                      >
                        {isLive ? 'Launch Live Preview →' : (
                          <>
                            View Details <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Details Modal for static portfolio items */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title || 'Project Showcase'}
          maxWidth="max-w-4xl"
        >
          {selectedProject && (
            <div className="space-y-6">
              {/* Full Image Preview */}
              <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-brand-border bg-slate-900 dark:bg-slate-950 shadow-md">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[500px] object-contain mx-auto"
                  onError={(e) => {
                    const fallback = selectedProject.image.replace('.png', '.jpg');
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
              </div>

              {/* Project Metadata */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="cyan">{selectedProject.category}</Badge>
                    <span className="text-xs text-brand-textSecondary">Verified Client Solution</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono font-medium text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-slate-900 px-2.5 py-1 rounded-md border border-cyan-200/90 dark:border-cyan-500/40"
                      >
                        {tag.startsWith('#') ? tag : `#${tag}`}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-brand-text leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Modal CTA Buttons */}
                <div className="pt-4 border-t border-slate-200 dark:border-brand-border flex flex-col sm:flex-row items-center justify-end gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close Preview
                  </Button>
                  <Button
                    href={`https://wa.me/${COMPANY_INFO.phoneClean}?text=Hello%20Nebula%20Infinite!%20I%20saw%20your%20project%20"${encodeURIComponent(
                      selectedProject.title
                    )}"%20and%20would%20like%20to%20discuss%20a%20similar%20solution.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="glow"
                    size="sm"
                    icon={<MessageSquare className="w-4 h-4 text-current" />}
                  >
                    Discuss Similar Solution
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* 80%-Width Desktop Interactive Live Demo Preview Modal */}
        <ProjectPreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      </div>
    </motion.section>
  );
}
