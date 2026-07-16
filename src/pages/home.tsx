import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { LINKS, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/constants";
import { ArrowRight, BookOpen, Layers, ShieldCheck, SearchCode, GitMerge } from "lucide-react";

export default function Home() {
return (
<Layout>
<SEO
title={`AIMS Guard | ${SITE_TAGLINE}`}
description={SITE_DESCRIPTION}
path="/"
schema={{
"@context": "https://schema.org",
"@type": "WebSite",
name: "AIMS Guard",
description: SITE_DESCRIPTION,
url: "https://aims-guard.replit.app",
author: {
"@type": "Person",
name: "Japmandeep (Sunny) Ahluwalia",
jobTitle: "Founder, Luxyn Ethics & Governance (LEG)",
sameAs: [
"https://www.linkedin.com/in/japmandeep-ahluwalia-a834ab24/",
"https://github.com/frozenheart7771-ship-it",
],
},
}}
/>

  {/* Hero Section */}
  <section className="relative py-24 md:py-32 overflow-hidden border-b border-border/40">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
      <div className="container mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6">
          AIMS Guard
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-primary mb-8 leading-snug">
          Operationalising Human Oversight through Accountability Triggers.
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          An independent AI Governance initiative providing precision frameworks to translate governance policies into auditable execution.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/frameworks">
            <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base font-medium group">
              Explore Frameworks
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/publications">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base font-medium">
              Read Publications
            </Button>
          </Link>
        </div>
  </motion.div>

  <div className="hidden lg:flex justify-center">
    <img
      src="/Images/AIMS Guard Logo.png"
      alt="AIMS Guard"
      className="w-full max-w-lg object-contain"
    />
  </div>
      </div>
  </section>

  {/* Featured Work */}
  <section className="py-16 md:py-20 border-b border-border/40">
    <div className="container mx-auto px-4 md:px-8">

        <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Featured Work</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground">Core resources and frameworks</h2>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            title: "Accountability Trigger Framework (ATF)",
            desc: "Operationalising Human Oversight through structured governance checkpoints.",
            label: "Explore Framework",
            href: "/frameworks",
            icon: "ATF",
          },
          {
            title: "Accountability Trigger Engine (ATE)",
            desc: "Demonstrating practical governance through enforceable accountability triggers.",
            label: "View Framework",
            href: "/frameworks",
            icon: "ATE",
          },
          {
            title: "AI Governance Publications",
            desc: "Framework papers, implementation guides and practical governance resources.",
            label: "Browse Publications",
            href: "/publications",
            icon: "PUB",
          },
          {
            title: "Practitioner Community",
            desc: "Independent review, discussion and continuous improvement of governance frameworks.",
            label: "Join Community",
            href: "/reviews",
            icon: "COM",
          },
        ].map((card, i) => (
          <motion.div
            key={card.icon}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="bg-card border border-border/60 rounded-lg p-6 flex flex-col gap-5 hover:border-border transition-colors"
          >
            <div className="w-9 h-9 rounded-md bg-background border border-border/60 flex items-center justify-center">
              <span className="text-[10px] font-bold text-primary tracking-wider">{card.icon}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground text-sm leading-snug mb-2">{card.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{card.desc}</p>
            </div>
            <Link href={card.href} className="text-xs font-medium text-primary hover:underline underline-offset-4 flex items-center gap-1 mt-auto">
              {card.label}
              <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>
        ))}
        </div>
      </div>
      </section>

  {/* Mission Section */}
  <section className="py-20 md:py-28 bg-card border-b border-border/40">
    <div className="container mx-auto px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-6 opacity-80" />
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Operationalising Trust through Practical AI Governance.
        </h2>
        <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
      </motion.div>
    </div>
  </section>

  {/* What are Accountability Triggers? */}
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            What are Accountability Triggers?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Accountability Triggers are defined conditions or thresholds that, when met, automatically invoke human oversight within AI systems.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            They are the mechanism by which governance frameworks become operational rather than aspirational—ensuring that human intervention occurs exactly when and where it is mandated.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border p-8 rounded-lg relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="mt-1"><SearchCode className="w-6 h-6 text-primary" /></div>
              <div>
                <h3 className="text-lg font-medium text-foreground">Condition Met</h3>
                <p className="text-sm text-muted-foreground mt-1">System detects threshold breach (e.g., confidence drop).</p>
              </div>
            </div>
            <div className="pl-3 border-l border-dashed border-border/60 py-2 ml-2">
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex gap-4">
              <div className="mt-1"><GitMerge className="w-6 h-6 text-primary" /></div>
              <div>
                <h3 className="text-lg font-medium text-foreground">Trigger Activated</h3>
                <p className="text-sm text-muted-foreground mt-1">Execution pipeline pauses autonomous action.</p>
              </div>
            </div>
            <div className="pl-3 border-l border-dashed border-border/60 py-2 ml-2">
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex gap-4">
              <div className="mt-1"><ShieldCheck className="w-6 h-6 text-primary" /></div>
              <div>
                <h3 className="text-lg font-medium text-foreground">Oversight Invoked</h3>
                <p className="text-sm text-muted-foreground mt-1">Human reviewer alerted for systematic audit.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>

  {/* Foundational Research */}
  <section className="py-20 md:py-28 border-b border-border/40">
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid md:grid-cols-[280px_1fr] gap-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            Foundational Research
          </p>
          <h2 className="text-2xl font-semibold leading-snug">
            Research into governance assurance and human oversight
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 text-muted-foreground leading-relaxed"
        >
          <p>
            AIMS Guard is developing original research exploring the conditional nature of governance assurance and practical approaches for operationalising human oversight through Accountability Triggers. This work examines the circumstances under which previously sufficient governance assurance should be reconsidered before AI-enabled activities proceed, and provides a structured methodology for embedding that consideration into AI operations.
          </p>
          <p>
            Research areas include governance assurance theory, accountability trigger design, human oversight operationalisation, and ISO/IEC 42001 implementation practice. Papers in progress are listed in the Publications section.
          </p>
        </motion.div>
      </div>
    </div>
  </section>

  {/* Frameworks Teaser */}
  <section className="py-20 md:py-28 bg-card border-y border-border/40">
    <div className="container mx-auto px-4 md:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Core Frameworks</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Structured methodologies for governing AI systems.
          </p>
        </div>
        <Link href="/frameworks">
          <Button variant="outline" className="group">
            View All Frameworks
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        <Card className="bg-background border-border/60 hover:border-primary/50 transition-colors">
          <CardHeader>
            <Layers className="w-8 h-8 text-primary mb-4" />
            <CardTitle className="text-xl">Accountability Trigger Framework (ATF)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Provides structured conditions under which human oversight is triggered in AI systems, moving beyond reactive governance.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/frameworks" className="text-sm font-medium text-primary hover:underline underline-offset-4 flex items-center">
              Read details <ArrowRight className="ml-1 w-3 h-3" />
            </Link>
          </CardFooter>
        </Card>

        <Card className="bg-background border-border/60 hover:border-primary/50 transition-colors">
          <CardHeader>
            <SearchCode className="w-8 h-8 text-primary mb-4" />
            <CardTitle className="text-xl">Accountability Trigger Engine (ATE)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A practical implementation layer that executes trigger logic within AI pipelines, bridging policy and operational reality.
            </p>
          </CardContent>
          <CardFooter>
            <Link href="/frameworks" className="text-sm font-medium text-primary hover:underline underline-offset-4 flex items-center">
              Read details <ArrowRight className="ml-1 w-3 h-3" />
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  </section>

  {/* Why Human Oversight Matters */}
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-8">Why Human Oversight Matters</h2>
        <div className="text-lg text-muted-foreground space-y-6 leading-relaxed text-left">
          <p>
            As AI systems scale in autonomy, the risk of unobserved compounding errors increases exponentially. Human oversight cannot be an afterthought; it must be a structural requirement integrated at the architectural level.
          </p>
          <p>
            Organisations deploying AI need auditable, systematic mechanisms to ensure that high-stakes decisions are reviewed by qualified human agents. This is not merely an ethical imperative, but a foundational requirement of emerging global regulations, including the EU AI Act and ISO/IEC 42001 standards.
          </p>
        </div>
      </motion.div>
    </div>
  </section>

  {/* Publications Teaser */}
  <section className="py-20 md:py-28 bg-card border-y border-border/40">
    <div className="container mx-auto px-4 md:px-8">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Featured Publications</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Research and position papers on operational governance.
          </p>
        </div>
        <Link href="/publications">
          <Button variant="outline" className="group">
            View All Publications
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "The Foundational Theory of Governance Assurance",
            status: "Research in Progress",
            desc: "Examines the conditional nature of governance assurance and the circumstances under which previously sufficient assurance should be reconsidered before AI-enabled activities proceed.",
          },
          {
            title: "Accountability Trigger Framework",
            status: "Research in Progress",
            desc: "A practical governance framework providing a structured methodology for defining and embedding auditable oversight conditions within AI operations.",
          },
        ].map((pub, i) => (
          <Card key={i} className="bg-background border-border/60">
            <CardHeader>
              <div className="text-xs font-medium text-blue-300 mb-2 tracking-wider uppercase">{pub.status}</div>
              <CardTitle className="text-lg leading-snug">{pub.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{pub.desc}</p>
            </CardContent>
            <CardFooter>
              <Link href="/publications" className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center">
                View research <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  </section>

  {/* Practitioner Reviews Invitation */}
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4 md:px-8 max-w-4xl text-center">
      <BookOpen className="w-10 h-10 text-primary mx-auto mb-6 opacity-80" />
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">Open for Practitioner Review</h2>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
        AIMS Guard welcomes constructive review and discussion from the practitioner community. We thank our public reviewers, including <strong>George-Adrian Caboc</strong> and <strong>Charles Rupp</strong>, for their rigorous feedback.
      </p>
      <div className="flex justify-center gap-4">
        <Link href="/reviews">
          <Button size="lg" className="h-12 px-8">Join the Discussion</Button>
        </Link>
      </div>
    </div>
  </section>

  {/* GitHub & CTA */}
  <section className="py-24 md:py-32 bg-card border-t border-border/40 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
    <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
      <h2 className="text-3xl md:text-5xl font-bold mb-6">Operationalise Your Governance</h2>
      <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
        Access the AIMS Guard frameworks, contribute to the open-source projects, and engage with ongoing research into practical human oversight in AI systems.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link href="/get-involved">
          <Button size="lg" className="w-full sm:w-auto h-12 px-8">
            Get Involved
          </Button>
        </Link>
        <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8" asChild>
          <a href={LINKS.githubAte} target="_blank" rel="noopener noreferrer">
            View on GitHub
          </a>
        </Button>
      </div>
    </div>
  </section>
</Layout>
);
}

