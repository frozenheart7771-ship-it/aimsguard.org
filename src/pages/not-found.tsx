import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Layout>
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist. Return to AIMS Guard to explore AI governance frameworks, publications and practitioner reviews."
        path="/404"
      />
      <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Page not found</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Button asChild>
          <Link href="/">
            Return to home
            <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Layout>
  );
}
