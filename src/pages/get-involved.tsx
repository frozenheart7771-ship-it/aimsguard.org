import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { LINKS } from "@/lib/constants";
import {
  Github,
  Linkedin,
  MessageSquare,
  Mail,
  FlaskConical,
  ExternalLink,
} from "lucide-react";

export default function GetInvolved() {
  const { toast } = useToast();
  // SEO is declared inside the return so it renders inside HelmetProvider

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mojonevq", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast({
          title: "Message sent successfully",
          description:
            "Thank you for contacting AIMS Guard. Your message has been received.",
        });

        form.reset();
      } else {
        toast({
          title: "Submission failed",
          description: "Unable to send your message. Please try again.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Network error",
        description: "Please check your internet connection and try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <SEO
        title="Get Involved Today"
        description="Contribute to AIMS Guard through practitioner review, research collaboration or direct contact. Independent review improves the quality and operational utility of AI governance frameworks."
        path="/get-involved"
      />

      {/* Header */}
      <div className="border-b border-border/40 bg-card py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Engagement
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
              Get Involved
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AIMS Guard welcomes constructive professional engagement.
              Practitioner reviews, research discussions and implementation
              feedback are encouraged.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-14 md:py-20 space-y-16 max-w-4xl">
        {/* Section 1 — Practitioner Review */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="border-b border-border/40 pb-4 mb-8">
            <h2 className="text-2xl font-semibold">Practitioner Review</h2>
          </div>
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                AIMS Guard invites qualified practitioners to review its
                frameworks, implementation guidance and publications.
                Constructive, independent review improves the quality and
                practical utility of governance resources.
              </p>
              <p>
                Reviews are welcome from professionals working across AI
                Governance, Responsible AI, AI Assurance, Internal Audit, Risk,
                Compliance, ISO/IEC 42001 and AI Management Systems. There is no
                requirement for institutional affiliation. Practitioner
                experience is the relevant qualification.
              </p>
              <p>
                Public reviews are published with the contributor's knowledge
                and consent. Private contributions remain confidential. AIMS
                Guard does not seek endorsements; it seeks substantive
                professional engagement.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                size="lg"
                className="h-12 px-7 font-medium whitespace-nowrap"
                asChild
              >
                <a
                  href={LINKS.practitionerForm}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Submit Practitioner Feedback
                </a>
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Section 2 — Research & Collaboration */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="border-b border-border/40 pb-4 mb-8">
            <h2 className="text-2xl font-semibold">Research & Collaboration</h2>
          </div>
          <div className="bg-card border border-border/60 rounded-lg p-8 flex gap-6">
            <FlaskConical className="w-7 h-7 text-primary shrink-0 mt-0.5" />
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                AIMS Guard welcomes discussion around AI Governance research,
                implementation guidance and practical frameworks. Areas of
                particular interest include Human Oversight operationalisation,
                Accountability Trigger design, ISO/IEC 42001 implementation, AI
                assurance methodology and AI governance in regulated sectors.
              </p>
              <p>
                Collaboration may take the form of structured practitioner
                review, joint development of implementation guidance, or
                participation in the AIMS Guard GitHub projects. AIMS Guard is
                also open to discussion with academic researchers, standards
                bodies and regulatory practitioners with substantive interest in
                these areas.
              </p>
              <p className="text-xs border-t border-border/40 pt-4 mt-2">
                Collaboration with AIMS Guard does not imply endorsement of its
                frameworks, methodologies or positions. All engagements are
                conducted on the basis of independent professional judgement.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 3 — Connect */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="border-b border-border/40 pb-4 mb-8">
            <h2 className="text-2xl font-semibold">Connect</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {/* LinkedIn */}
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border/60 rounded-lg p-6 flex flex-col gap-4 hover:border-border transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-md bg-background border border-border/60 flex items-center justify-center">
                  <Linkedin className="w-5 h-5 text-primary" />
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm mb-1">
                  LinkedIn
                </p>
                <p className="text-xs text-muted-foreground leading-snug">
                  Professional updates, framework announcements and governance
                  commentary.
                </p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={LINKS.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border/60 rounded-lg p-6 flex flex-col gap-4 hover:border-border transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-md bg-background border border-border/60 flex items-center justify-center">
                  <Github className="w-5 h-5 text-primary" />
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm mb-1">
                  GitHub
                </p>
                <p className="text-xs text-muted-foreground leading-snug">
                  Open framework resources, implementation references and
                  project repositories.
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href={LINKS.email}
              className="bg-card border border-border/60 rounded-lg p-6 flex flex-col gap-4 hover:border-border transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-md bg-background border border-border/60 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm mb-1">
                  Email
                </p>
                <p className="text-xs text-muted-foreground leading-snug">
                  Direct contact for research enquiries, collaboration proposals
                  and media.
                </p>
              </div>
            </a>
          </div>
        </motion.section>

        {/* Section 4 — Contact form */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div className="border-b border-border/40 pb-4 mb-8">
            <h2 className="text-2xl font-semibold">Contact</h2>
          </div>
          <div className="grid md:grid-cols-[1fr_1.6fr] gap-10 items-start">
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                Use this form for general enquiries, research discussion
                requests, or to register interest in forthcoming AIMS Guard
                publications and resources.
              </p>
              <p>
                Practitioners wishing to submit a formal framework review should
                use the Practitioner Feedback route above, which routes
                submissions into the structured review programme.
              </p>
              <p className="text-xs border-t border-border/40 pt-4">
                AIMS Guard welcomes constructive professional engagement.
                Practitioner reviews, research discussions and implementation
                feedback are encouraged.
              </p>
            </div>

            <div className="bg-card border border-border/60 rounded-lg p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm">
                    Full Name{" "}
                    <span aria-hidden="true" className="text-primary">
                      *
                    </span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    aria-required="true"
                    autoComplete="name"
                    placeholder="Your full name"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm">
                    Email Address{" "}
                    <span aria-hidden="true" className="text-primary">
                      *
                    </span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    autoComplete="email"
                    placeholder="your@email.com"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    autoComplete="off"
                    placeholder="Research enquiry / Implementation question / Other"
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm">
                    Message{" "}
                    <span aria-hidden="true" className="text-primary">
                      *
                    </span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    aria-required="true"
                    placeholder="Your message"
                    className="min-h-[130px] bg-background resize-y"
                  />
                </div>
                <Button type="submit" className="w-full h-11 font-medium">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </motion.section>
      </div>
    </Layout>
  );
}
