import { Link, useLocation } from "wouter";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, LINKS, SITE_NAME } from "@/lib/constants";

/**
 * Site-wide shell: sticky header with responsive nav, main content slot, footer.
 * Active page is highlighted in the nav and announced via aria-current="page".
 */
export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Keep the browser tab title in sync with the current route
  useEffect(() => {
    const currentLink = NAV_LINKS.find((link) => link.href === location);
    const title =
      currentLink && currentLink.href !== "/"
        ? `${currentLink.label} | ${SITE_NAME}`
        : `${SITE_NAME} | Operationalising AI Governance`;
    document.title = title;
  }, [location]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Skip-to-content link — visible only when focused via keyboard */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* ------------------------------------------------------------------ */}
      {/* Header / navigation                                                  */}
      {/* ------------------------------------------------------------------ */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            aria-label={`${SITE_NAME} — home`}
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <img
              src="/Images/AIMS Guard Logo.png"
              alt="AIMS Guard Logo"
              className="w-75 h-75 object-contain"
            />
            <span className="font-semibold text-lg tracking-tight">
              {SITE_NAME}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile nav (Sheet drawer) */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground"
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-nav"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-l-border">
              <nav
                id="mobile-nav"
                aria-label="Mobile navigation"
                className="flex flex-col gap-6 mt-8"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = location === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Page content                                                         */}
      {/* ------------------------------------------------------------------ */}
      <main id="main-content" className="flex-1 flex flex-col" tabIndex={-1}>
        {children}
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                               */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-border/40 bg-card/50">
        <div className="container mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/Images/AIMS Guard Logo.png"
              alt="AIMS Guard Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="font-semibold text-sm text-muted-foreground">
              {SITE_NAME}
            </span>
          </div>

          <p className="text-sm text-muted-foreground">
            &copy; 2026 {SITE_NAME}. All rights reserved.
          </p>

          <nav aria-label="Footer links" className="flex gap-4">
            <a
              href={LINKS.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              GitHub
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
