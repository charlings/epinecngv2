import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";
import logoImage from "@assets/images/logo/epinec.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions/business", label: "Business Solutions" },
      { href: "/solutions/cloud", label: "Cloud Solutions" },
      { href: "/solutions/cybersecurity", label: "Cybersecurity" },
      { href: "/solutions/sypher", label: "EPINEC Sypher" },
    ],
  },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <>
      <div className="bg-primary text-primary-foreground py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-6">
            <a
              href="tel:+2348187144099"
              className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              data-testid="link-phone"
            >
              <Phone className="h-4 w-4" />
              +234 818 714 4099
            </a>
            <a
              href="mailto:info@epinecng.com"
              className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              data-testid="link-email"
            >
              <Mail className="h-4 w-4" />
              info@epinecng.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://web.facebook.com/epinec"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              data-testid="link-facebook"
            >
              <SiFacebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/company/78771306/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              data-testid="link-linkedin"
            >
              <SiLinkedin className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com/IbetoObi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              data-testid="link-twitter"
            >
              <SiX className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm"
            : "bg-background"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
              <img
                src={logoImage}
                alt="EPINEC Logo"
                className="h-10 w-auto"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  {link.children ? (
                    <>
                      <button
                        className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                          location.startsWith("/solutions")
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.href ? null : link.href
                          )
                        }
                        data-testid={`nav-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute top-full left-0 pt-2 transition-all duration-200">
                        <div className="bg-popover border border-popover-border rounded-md shadow-lg py-2 min-w-[200px]">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                              data-testid={`nav-${child.label.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                        location === link.href
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                      data-testid={`nav-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                asChild
                className="hidden sm:inline-flex"
                data-testid="button-get-started"
              >
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsOpen(!isOpen)}
                data-testid="button-mobile-menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-border">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.children ? (
                    <>
                      <button
                        className="flex items-center justify-between w-full px-4 py-3 text-base font-medium text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-accent"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.href ? null : link.href
                          )
                        }
                        data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            openDropdown === link.href ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openDropdown === link.href && (
                        <div className="ml-4 mt-1 flex flex-col gap-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-accent"
                              data-testid={`mobile-nav-${child.label.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 text-base font-medium transition-colors rounded-md hover:bg-accent ${
                        location === link.href
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary"
                      }`}
                      data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <Button asChild className="mt-2" data-testid="mobile-button-get-started">
                <Link href="/contact">Get Started</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
