import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Cloud,
  Server,
  Database,
  Lock,
  Gauge,
  RefreshCw,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import cloudBanner from "@assets/generated_images/cloud_solutions_hero_image.png";

const features = [
  {
    icon: Cloud,
    title: "Microsoft Azure",
    description:
      "Build, deploy, and manage applications on Microsoft's cloud platform with enterprise-grade security and scalability.",
  },
  {
    icon: Server,
    title: "Microsoft 365",
    description:
      "Empower your workforce with productivity tools, collaboration features, and secure cloud storage.",
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description:
      "Unlock insights from your data with Azure Synapse Analytics, Power BI, and machine learning solutions.",
  },
  {
    icon: Lock,
    title: "Cloud Security",
    description:
      "Protect your cloud workloads with Azure Security Center, identity management, and compliance tools.",
  },
  {
    icon: Gauge,
    title: "DevOps & Automation",
    description:
      "Accelerate development with Azure DevOps, containerization, and infrastructure as code.",
  },
  {
    icon: RefreshCw,
    title: "Hybrid Solutions",
    description:
      "Seamlessly connect on-premises infrastructure with cloud services for flexibility and control.",
  },
];

const benefits = [
  "Reduce infrastructure costs by up to 50%",
  "Scale resources on-demand",
  "Enable remote work capabilities",
  "Improve disaster recovery readiness",
  "Enhance security and compliance",
  "Access to latest technologies",
];

export default function CloudSolutions() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="cloud-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={cloudBanner}
            alt="Cloud Solutions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Cloud Solutions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Break Business Barriers with Microsoft Cloud Technologies
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="cloud-intro">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Transform with Cloud
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Break Business Barriers, Empower your employees, Optimize your
                Operations and Transform your Products and Supply Chain with
                Microsoft Cloud solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                EPINEC provides transformed enterprise-wide solutions across the
                Microsoft Cloud Stack including Azure, Microsoft 365, and hybrid
                cloud configurations tailored to your business needs.
              </p>
              <Button asChild size="lg" data-testid="cloud-contact">
                <Link href="/contact">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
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

      <section className="py-20 px-6 bg-accent" data-testid="cloud-features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Cloud Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive cloud solutions powered by Microsoft technologies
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

      <section className="py-16 px-6 bg-primary" data-testid="cloud-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready for Cloud Transformation?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Let our cloud experts help you migrate and optimize your infrastructure
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="cloud-cta-contact"
          >
            <Link href="/contact">
              Schedule Assessment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
