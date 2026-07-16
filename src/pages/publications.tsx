import { useState } from "react";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { FileText, BarChart2, Clock, Quote, FlaskConical } from "lucide-react";
import {
  CATEGORIES,
  PUBLICATIONS,
  UPCOMING_PUBLICATIONS,
  STATUS_BADGE_STYLES,
} from "@/data/publications";
import type { FilterCategory } from "@/types";

export default function Publications() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      <SEO
        title="Publications"
        description="AIMS Guard research in progress: framework papers on governance assurance, Accountability Triggers, Human Oversight operationalisation, and AI governance visibility."
        path="/publications"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AIMS Guard Research & Publications",
          description:
            "Original research and framework papers on governance assurance, Accountability Triggers, Human Oversight, and AI governance visibility.",
          url: "https://aims-guard.replit.app/publications",
        }}
      />

      {/* Page header */}
      <div className="border-b border-border/40 bg-card py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Research &amp; Publications
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Publications
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AIMS Guard is developing a programme of original research into
              governance assurance and the operationalisation of human oversight
              in AI systems. The papers listed below document work in progress.
              They are shared here to communicate the scope and direction of the
              research, not to represent completed or available texts.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-14 md:py-20 space-y-20">
        {/* Category filter + publication list */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
            Filter by Category
          </h2>

          {/* Filter buttons */}
          <div
            role="group"
            aria-label="Filter publications by category"
            className="flex flex-wrap gap-2 mb-10"
          >
            {CATEGORIES.map(({ label, icon: Icon }) => {
              const isActive = activeCategory === label;
              return (
                <button
                  key={label}
                  onClick={() => setActiveCategory(label)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-primary/10 text-foreground border-primary/40"
                      : "bg-card text-muted-foreground border-border/60 hover:text-foreground hover:border-border"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                  {label !== "All" && (
                    <span
                      className="text-xs text-muted-foreground ml-0.5"
                      aria-label={`${PUBLICATIONS.filter((p) => p.category === label).length} items`}
                    >
                      ({PUBLICATIONS.filter((p) => p.category === label).length}
                      )
                    </span>
                  )}
                </button>
              );
            })}
            {/* Placeholder for a future category not yet available */}
            <span
              role="button"
              aria-disabled="true"
              tabIndex={-1}
              className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border bg-card text-muted-foreground border-border/60 opacity-50 cursor-not-allowed"
            >
              <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
              Case Studies
              <span className="text-xs ml-0.5">(Coming Soon)</span>
            </span>
          </div>

          {/* Publication cards */}
          <div className="space-y-5 max-w-3xl">
            {filtered.map((pub, i) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-card border border-border/60 rounded-lg p-7 hover:border-border transition-colors"
              >
                {/* Status + category row */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${STATUS_BADGE_STYLES[pub.status]}`}
                  >
                    {pub.status}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <FileText className="w-3 h-3" aria-hidden="true" />
                    {pub.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground leading-snug mb-3">
                  {pub.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {pub.abstract}
                </p>

                {/* Keyword tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-0.5 rounded bg-background border border-border/60 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* For Research in Progress items: show no download button */}
                {pub.status === "Research in Progress" && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <FlaskConical
                      className="w-3 h-3 shrink-0"
                      aria-hidden="true"
                    />
                    This publication is currently undergoing independent expert
                    review and editorial refinement before public release.
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        {/* Upcoming publications */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-semibold mb-3 border-b border-border/40 pb-4">
            Further Research
          </h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
            The following publications address specific implementation and
            practitioner themes. They are planned as distinct contributions from
            the core framework papers above.
          </p>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {UPCOMING_PUBLICATIONS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="bg-card border border-border/60 border-dashed rounded-lg p-5 flex flex-col gap-3"
              >
                <div className="flex items-center gap-2">
                  <Clock
                    className="w-3.5 h-3.5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="text-xs text-muted-foreground">
                    {item.note}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground leading-snug">
                  {item.title}
                </p>
                <span className="text-xs px-2.5 py-0.5 rounded bg-background border border-border/60 text-muted-foreground self-start">
                  {item.category}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Citation & reuse policy */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <h2 className="text-2xl font-semibold mb-6 border-b border-border/40 pb-4">
            Citation &amp; Reuse
          </h2>
          <div className="bg-card border border-border/60 rounded-lg p-8 flex gap-6">
            <Quote
              className="w-8 h-8 text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                AIMS Guard publications may be cited with appropriate
                attribution to the author and AIMS Guard as the publishing
                initiative. Where a publication is associated with a specific
                framework version, the version should be noted in the citation.
              </p>
              <p>
                Practitioners are invited to engage with publications through
                the Practitioner Review programme — submitting substantive
                commentary, identifying areas requiring further development, or
                proposing alternative approaches. AIMS Guard does not seek
                endorsements; it seeks rigorous professional engagement.
              </p>
              <p>
                For reuse, adaptation or translation of publication content for
                non-commercial governance purposes, contact AIMS Guard through
                the Get Involved page. Commercial reproduction requires explicit
                written permission.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </Layout>
  );
}
