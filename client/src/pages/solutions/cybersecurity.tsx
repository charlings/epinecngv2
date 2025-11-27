import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  FileCheck,
  Users,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import cyberBanner from "@assets/generated_images/cybersecurity_hero_image.png";

const features = [
  {
    icon: Eye,
    title: "Threat Detection",
    description:
      "Advanced monitoring and detection systems to identify and respond to security threats in real-time.",
  },
  {
    icon: Lock,
    title: "Identity Protection",
    description:
      "Secure access management, multi-factor authentication, and privileged identity solutions.",
  },
  {
    icon: Shield,
    title: "Endpoint Security",
    description:
      "Comprehensive protection for devices, servers, and workstations across your organization.",
  },
  {
    icon: AlertTriangle,
    title: "Incident Response",
    description:
      "Rapid response services to contain, remediate, and recover from security incidents.",
  },
  {
    icon: FileCheck,
    title: "Compliance Management",
    description:
      "Ensure adherence to industry regulations and security standards including ISO, SOC, and GDPR.",
  },
  {
    icon: Users,
    title: "Security Training",
    description:
      "Employee awareness programs to build a security-conscious culture in your organization.",
  },
];

const partners = [
  "Qualys",
  "Palo Alto Networks",
  "Breach Secure Now",
  "Microsoft Security",
];

const benefits = [
  "24/7 security monitoring and support",
  "Reduced risk of data breaches",
  "Improved regulatory compliance",
  "Faster threat detection and response",
  "Enhanced employee security awareness",
  "Business continuity protection",
];

export default function CybersecuritySolutions() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="cyber-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={cyberBanner}
            alt="Cybersecurity Solutions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Cybersecurity Solutions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Protect Your Digital Assets with Enterprise-Grade Security
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="cyber-intro">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Secure Your Digital Way of Life
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Protect your users, applications, and identity from threats by
                deploying next-generation cybersecurity solutions. Security is top
                of mind for most of our customers.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With the help of our technical partners Qualys, Breach Secure Now,
                and Palo Alto Networks, we offer next-generation Cybersecurity
                Services so you can secure your digital way of life.
              </p>
              <div className="flex flex-wrap gap-3">
                {partners.map((partner, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {partner}
                  </span>
                ))}
              </div>
              <Button asChild size="lg" data-testid="cyber-contact">
                <Link href="/contact">
                  Get Security Assessment <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-accent"
                >
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-accent" data-testid="cyber-features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Security Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive security solutions to protect every aspect of your organization
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="h-full hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-primary" data-testid="cyber-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Strengthen Your Security?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Get a comprehensive security assessment from our experts
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="cyber-cta-contact"
          >
            <Link href="/contact">
              Request Assessment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
