import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Cloud, Shield, Briefcase, Cpu, ArrowRight } from "lucide-react";

import solutionsBanner from "@assets/generated_images/tech_consulting_hero_image.png";

const solutions = [
  {
    icon: Briefcase,
    title: "Business Solutions",
    description:
      "Leverage Microsoft Dynamics 365 and Power Platform to streamline operations, enhance customer engagement, and boost productivity across your organization.",
    href: "/solutions/business",
    features: [
      "Dynamics 365 Sales & Marketing",
      "Customer Service Solutions",
      "Business Central ERP",
      "Power Platform Development",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Transform your infrastructure with Microsoft Azure and cloud-first strategies. Scale seamlessly, reduce costs, and enable remote work capabilities.",
    href: "/solutions/cloud",
    features: [
      "Azure Infrastructure",
      "Microsoft 365 Migration",
      "Hybrid Cloud Setup",
      "Cloud Security",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions. From threat detection to compliance management, we've got you covered.",
    href: "/solutions/cybersecurity",
    features: [
      "Security Assessments",
      "Threat Detection",
      "Identity Protection",
      "Compliance Management",
    ],
  },
  {
    icon: Cpu,
    title: "EPINEC Sypher",
    description:
      "Our AI-powered recommendation engine that analyzes your business needs and provides tailored cybersecurity solutions designed specifically for you.",
    href: "/solutions/sypher",
    features: [
      "AI-Powered Analysis",
      "Custom Recommendations",
      "Risk Assessment",
      "Implementation Roadmap",
    ],
  },
];

export default function Solutions() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="solutions-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={solutionsBanner}
            alt="Our Solutions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Our Solutions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="solutions-list">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Explore Our Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose the solution that best fits your business requirements
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <Card key={index} className="h-full hover-elevate overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <solution.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-3">
                          {solution.title}
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          {solution.description}
                        </p>
                        <ul className="grid grid-cols-2 gap-2 mb-6">
                          {solution.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button
                          asChild
                          data-testid={`solution-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <Link href={solution.href}>
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-accent" data-testid="solutions-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Not Sure Which Solution Is Right for You?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our experts can help you identify the best solutions for your business
          </p>
          <Button asChild size="lg" data-testid="solutions-contact">
            <Link href="/contact">
              Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
