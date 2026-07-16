import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { ShieldCheck, GraduationCap, Award, Briefcase, Star, Mic, Trophy } from "lucide-react";

const highlights = [
  {
    icon: <Briefcase className="w-5 h-5 text-primary" />,
    title: "Founder",
    subtitle: "Luxyn Ethics & Governance (LEG)",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-primary" />,
    title: "Creator",
    subtitle: "Accountability Trigger Framework (ATF)",
  },
  {
    icon: <Star className="w-5 h-5 text-primary" />,
    title: "Creator",
    subtitle: "Accountability Trigger Engine (ATE)",
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-primary" />,
    title: "Oxford University",
    subtitle: "Executive Programme in AI Ethics, Regulation & Compliance",
  },
  {
    icon: <Award className="w-5 h-5 text-primary" />,
    title: "Certified AI Ethicist (CAIE)",
    subtitle: "Professional Certification",
  },
  {
    icon: <Award className="w-5 h-5 text-primary" />,
    title: "BSI ISO/IEC 42001:2023",
    subtitle: "Lead Implementer",
  },
  {
    icon: <Mic className="w-5 h-5 text-primary" />,
    title: "AI Public Sector Week 2026",
    subtitle: "Invited Speaker",
  },
  {
    icon: <Trophy className="w-5 h-5 text-primary" />,
    title: "Global Trust Challenge 2026",
    subtitle: "Selected for Prototyping Phase",
  },
];

export default function About() {
  return (
    <Layout>
      <SEO
        title="About"
        description="AIMS Guard is the flagship AI Governance initiative of Japmandeep (Sunny) Ahluwalia, Founder of Luxyn Ethics & Governance (LEG). BSI ISO/IEC 42001:2023 Lead Implementer, Certified AI Ethicist, and Oxford Executive Programme alumnus."
        path="/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About AIMS Guard",
          url: "https://aims-guard.replit.app/about",
          mainEntity: {
            "@type": "Person",
            name: "Japmandeep (Sunny) Ahluwalia",
            jobTitle: "Founder, Luxyn Ethics & Governance (LEG)",
            description:
              "AI Governance practitioner specialising in Human Oversight operationalisation through Accountability Triggers. Creator of the Accountability Trigger Framework (ATF) and Accountability Trigger Engine (ATE).",
            sameAs: [
              "https://www.linkedin.com/in/japmandeep-ahluwalia-a834ab24/",
              "https://github.com/frozenheart7771-ship-it",
            ],
          },
        }}
      />
      <div className="border-b border-border/40 bg-card py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">About</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">About AIMS Guard</h1>
            <p className="text-lg md:text-xl text-primary font-medium leading-relaxed mb-4">
              "Operationalising Human Oversight through Accountability Triggers."
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AIMS Guard is the flagship AI Governance initiative developed by Luxyn Ethics & Governance (LEG), focused on operationalising Human Oversight through Accountability Triggers — converting governance principles into auditable, operational mechanisms that organisations can implement and sustain.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="max-w-4xl space-y-16">

          {/* Founder Profile */}
          <div>
            <h2 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">Founder Profile</h2>
            <div className="grid md:grid-cols-[1fr_2fr] gap-12">
              <div>
                <div className="aspect-square rounded-lg overflow-hidden border border-border/60 mb-6">
                  <img
                    src="/sunny-ahluwalia.jpeg"
                    alt="Japmandeep (Sunny) Ahluwalia"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">Japmandeep (Sunny) Ahluwalia</h3>
                <p className="text-primary font-medium mb-6">Founder, Luxyn Ethics & Governance (LEG)</p>
              </div>

              <div className="prose prose-invert prose-p:text-muted-foreground max-w-none space-y-0">
                <p className="text-lg leading-relaxed">
                  Japmandeep (Sunny) Ahluwalia is the Founder of Luxyn Ethics & Governance (LEG), an independent AI Governance practice focused on translating Responsible AI principles into practical, auditable governance controls.
                </p>
                <p className="text-lg leading-relaxed">
                  His work centres on operationalising Human Oversight through Accountability Triggers, helping organisations move beyond governance policies towards governance execution.
                </p>
                <p className="text-lg leading-relaxed">
                  With over 20 years of international leadership experience across regulated industries, Sunny combines operational leadership with AI Governance to develop practical frameworks, implementation guidance and open resources that organisations can adopt with confidence.
                </p>
                <p className="text-lg leading-relaxed">
                  Current research focuses on governance assurance, accountability, operational trust, and practical approaches for implementing human oversight in AI systems.
                </p>
                <p className="text-lg leading-relaxed">
                  AIMS Guard is the flagship public initiative through which this work is shared with the global AI Governance community.
                </p>
              </div>
            </div>
          </div>

          {/* Why AIMS Guard Exists */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">Why AIMS Guard Exists</h2>
            <div className="bg-card border border-border/60 rounded-lg p-8 space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Despite increasing AI regulation, many organisations still struggle to operationalise Human Oversight. Policies explain what organisations should do, but they rarely define <em>when</em> human intervention should occur during real-world AI operations.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                AIMS Guard was created to bridge this implementation gap through Accountability Triggers — practical governance checkpoints that identify high-risk AI activities, require documented human review where appropriate, and improve accountability, transparency and auditability across the AI lifecycle.
              </p>
            </div>
          </motion.div>

          {/* Professional Highlights */}
          <div>
            <h2 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">Professional Highlights</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="bg-card border border-border/60 rounded-lg p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-background border border-border/60">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm leading-snug">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{item.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
