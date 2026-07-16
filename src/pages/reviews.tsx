import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageSquare, Clock, CheckCircle2 } from "lucide-react";
import { LINKS } from "@/lib/constants";
import { REVIEWERS, REVIEW_PRINCIPLES } from "@/data/reviews";

export default function Reviews() {
  return (
    <Layout>
      <SEO
        title="Practitioner Reviews & Discussions"
        description="AIMS Guard frameworks are refined through structured practitioner review. Read public discussions from AI governance professionals and submit your own independent review."
        path="/reviews"
        schema={{
          "@context": "https://schema.org",
          "@type": "DiscussionForumPosting",
          name: "AIMS Guard Practitioner Review Programme",
          description:
            "Structured peer review of AI governance frameworks by independent practitioners.",
          url: "https://aims-guard.replit.app/reviews",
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
              Peer Review Programme
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Practitioner Reviews &amp; Discussions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AIMS Guard frameworks are developed through original research and refined through structured practitioner engagement. This page documents active discussions and provides a route for qualified practitioners to contribute their expertise.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-14 md:py-20 space-y-20">

        {/* Why practitioner review matters */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <h2 className="text-2xl font-semibold mb-6 border-b border-border/40 pb-4">
            Why Practitioner Review Matters
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-base">
            <p>
              AI Governance frameworks improve through open professional discussion, constructive critique and independent review. Frameworks developed without practitioner scrutiny risk being technically coherent but operationally unworkable — precise in their language but disconnected from the conditions in which governance must actually function.
            </p>
            <p>
              AIMS Guard invites practitioners to engage directly with the frameworks: to identify gaps, surface implementation challenges, propose refinements, and document where the frameworks succeed or fall short in practice. This is not a feedback channel. It is a structured peer-review process, and contributions are treated accordingly.
            </p>
            <p>
              Practitioner discussions are published with the contributor's knowledge and consent. Private contributions remain confidential. No contribution is edited to reflect more favourably on the frameworks than the reviewer intends.
            </p>
          </div>
        </motion.section>

        {/* Public practitioner discussions */}
        <section>
          <h2 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">
            Public Practitioner Discussions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {REVIEWERS.map((r, i) => (
              <motion.article
                key={r.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card border border-border/60 rounded-lg p-7 flex flex-col gap-6"
              >
                {/* Reviewer identity */}
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-semibold text-sm shrink-0"
                  >
                    {r.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Professional Discussion</p>
                  </div>
                </div>

                {/* Topics covered */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                    Topics Covered
                  </p>
                  <ul className="space-y-2">
                    {r.topics.map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Status + CTA */}
                <div className="mt-auto space-y-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>
                      Status: <span className="text-foreground font-medium">Discussion Ongoing</span>
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    disabled
                    aria-disabled="true"
                    className="w-full cursor-not-allowed opacity-60"
                  >
                    Read Discussion (Coming Soon)
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-5 pl-1">
            Several practitioners have contributed through the private review process. Their contributions are not listed here.
          </p>
        </section>

        {/* Submit a review */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-semibold mb-6 border-b border-border/40 pb-4">
            Submit a Practitioner Review
          </h2>
          <div className="bg-card border border-border/60 rounded-lg p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <MessageSquare className="w-7 h-7 text-primary mb-4" aria-hidden="true" />
              <p className="text-base text-muted-foreground leading-relaxed">
                AIMS Guard welcomes constructive review from AI Governance, Responsible AI, AI Assurance, Risk, Audit, Compliance, ISO/IEC 42001 and AI Management System practitioners. If you have substantive observations on any AIMS Guard framework, we invite you to submit a formal practitioner review.
              </p>
            </div>
            <div className="shrink-0">
              <Button size="lg" className="h-12 px-8 text-base font-medium" asChild>
                <a
                  href={LINKS.practitionerForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Submit practitioner feedback (opens Google Form in new tab)"
                >
                  Submit Practitioner Feedback
                </a>
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Review principles */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-semibold mb-3 border-b border-border/40 pb-4">
            Review Principles
          </h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
            All practitioner reviews and discussions are conducted under the following principles. AIMS Guard does not publish testimonials, endorsements or promotional commentary.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEW_PRINCIPLES.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-card border border-border/60 rounded-lg p-5 flex gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground text-sm mb-1">{p.label}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </Layout>
  );
}
