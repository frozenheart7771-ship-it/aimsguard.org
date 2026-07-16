import { useState } from "react";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, MessageSquare, ChevronRight } from "lucide-react";
import {
  FRAMEWORKS,
  STATUS_BADGE_STYLES,
  DOWNLOAD_PLACEHOLDER,
} from "@/data/frameworks";

export default function Frameworks() {
  const [activeId, setActiveId] = useState<string>(FRAMEWORKS[0].id);
  const [activeSection, setActiveSection] = useState<string>("summary");

  const fw = FRAMEWORKS.find((f) => f.id === activeId)!;
  const section = fw.sections.find((s) => s.id === activeSection)!;

  return (
    <Layout>
      <SEO
        title="Frameworks"
        description="Explore AIMS Guard's original AI governance frameworks: the Accountability Trigger Framework (ATF), Accountability Trigger Engine (ATE), Human Oversight Review Framework (HORF), and AI Governance Visibility Framework (AGVF)."
        path="/frameworks"
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AIMS Guard Frameworks",
          description:
            "Original AI governance frameworks for operationalising Human Oversight through Accountability Triggers.",
          url: "https://aims-guard.replit.app/frameworks",
          hasPart: FRAMEWORKS.map((f) => ({
            "@type": "CreativeWork",
            name: f.title,
            identifier: f.abbr,
          })),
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
              Framework Repository
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Core Frameworks
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AIMS Guard develops original governance frameworks for
              operationalising Human Oversight in AI systems. Each framework
              addresses a distinct gap between governance policy and operational
              practice, providing structured methodologies that organisations
              can adopt, adapt and audit.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Framework selector tab bar — sticky below the site header */}
      <div className="border-b border-border/40 bg-background sticky top-[64px] z-10">
        <div className="container mx-auto px-4 md:px-8">
          <div
            role="tablist"
            aria-label="Select framework"
            className="flex gap-0 overflow-x-auto"
          >
            {FRAMEWORKS.map((f) => {
              const Icon = f.icon;
              const isActive = f.id === activeId;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`framework-panel-${f.id}`}
                  id={`framework-tab-${f.id}`}
                  onClick={() => {
                    setActiveId(f.id);
                    setActiveSection("summary");
                  }}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{f.abbr}</span>
                  <span className="hidden sm:inline text-muted-foreground">
                    — {f.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main content — two-column layout: left section nav + right content panel */}
      <div className="container mx-auto px-4 md:px-8 py-10 md:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-[260px_1fr] gap-10"
          >
            {/* Left sidebar: framework identity + section navigator */}
            <aside>
              <div className="mb-6 pb-6 border-b border-border/40">
                <div className="flex items-start gap-3 mb-3">
                  {(() => {
                    const Icon = fw.icon;
                    return (
                      <Icon
                        className="w-6 h-6 text-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    );
                  })()}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                      {fw.abbr}
                    </p>
                    <h2 className="text-base font-semibold text-foreground leading-snug">
                      {fw.title}
                    </h2>
                  </div>
                </div>
                <span
                  className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${STATUS_BADGE_STYLES[fw.status]}`}
                >
                  {fw.status}
                </span>
              </div>

              <nav aria-label={`${fw.abbr} sections`} className="space-y-0.5">
                {fw.sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    aria-current={s.id === activeSection ? "true" : undefined}
                    className={`w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-sm transition-colors ${
                      s.id === activeSection
                        ? "bg-primary/10 text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
                    }`}
                  >
                    <span>{s.label}</span>
                    {s.id === activeSection && (
                      <ChevronRight
                        className="w-3.5 h-3.5 text-primary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </nav>
            </aside>

            {/* Right panel: section content */}
            <main
              id={`framework-panel-${fw.id}`}
              aria-labelledby={`framework-tab-${fw.id}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeId}-${activeSection}`}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Download placeholder section */}
                  {section.content === DOWNLOAD_PLACEHOLDER ? (
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">
                        {section.label}
                      </h3>
                      <div className="w-12 h-px bg-primary mb-8" />
                      <div className="bg-card border border-border/60 rounded-lg p-8 flex flex-col items-start gap-4">
                        <Download
                          className="w-8 h-8 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-foreground font-medium mb-1">
                            Framework Document
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            This framework is currently undergoing independent
                            expert review and editorial refinement. The public
                            edition will be released following completion of the
                            review process to ensure technical accuracy,
                            practical relevance and governance quality. If you
                            would like early access or wish to participate in
                            the review programme, please register your interest
                            through the Get Involved page.
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          disabled
                          aria-disabled="true"
                          className="mt-2 cursor-not-allowed opacity-60"
                        >
                          <Download
                            className="w-4 h-4 mr-2"
                            aria-hidden="true"
                          />
                          Available After Expert Review
                        </Button>
                      </div>
                    </div>
                  ) : section.id === "discussion" ? (
                    /* Practitioner discussion section */
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">
                        {section.label}
                      </h3>
                      <div className="w-12 h-px bg-primary mb-8" />
                      <div className="bg-card border border-border/60 rounded-lg p-8 flex flex-col items-start gap-4">
                        <MessageSquare
                          className="w-8 h-8 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-foreground font-medium mb-1">
                            Open for Practitioner Review
                          </p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {typeof section.content === "string"
                              ? section.content
                              : ""}
                          </p>
                        </div>
                        <Button variant="outline" className="mt-2" asChild>
                          <a href="/reviews">Submit Practitioner Feedback</a>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* Standard text / bullet-list section */
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">
                        {section.label}
                      </h3>
                      <div className="w-12 h-px bg-primary mb-8" />
                      {Array.isArray(section.content) ? (
                        <ul className="space-y-3">
                          {section.content.map((item, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-muted-foreground leading-relaxed"
                            >
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted-foreground leading-relaxed text-base">
                          {section.content}
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Prev / next section navigation */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-border/40">
                {(() => {
                  const idx = fw.sections.findIndex(
                    (s) => s.id === activeSection,
                  );
                  const prev = fw.sections[idx - 1];
                  const next = fw.sections[idx + 1];
                  return (
                    <>
                      <div>
                        {prev && (
                          <button
                            onClick={() => setActiveSection(prev.id)}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                          >
                            <ChevronRight
                              className="w-3.5 h-3.5 rotate-180"
                              aria-hidden="true"
                            />
                            {prev.label}
                          </button>
                        )}
                      </div>
                      <div>
                        {next && (
                          <button
                            onClick={() => setActiveSection(next.id)}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                          >
                            {next.label}
                            <ChevronRight
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>
            </main>
          </motion.div>
        </AnimatePresence>
      </div>
    </Layout>
  );
}
