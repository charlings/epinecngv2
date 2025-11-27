import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Cloud,
  Shield,
  Briefcase,
  Monitor,
  Database,
  Settings,
  Users,
  Headphones,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import serviceBanner from "@assets/generated_images/tech_consulting_hero_image.png";

const services = [
  {
    icon: Cloud,
    title: "Microsoft Cloud Solutions",
    description:
      "Comprehensive Microsoft 365 and Azure implementations for modern workplace transformation.",
    features: [
      "Microsoft 365 deployment and migration",
      "Azure infrastructure setup",
      "SharePoint and Teams configuration",
      "Power Platform solutions",
    ],
  },
  {
    icon: Briefcase,
    title: "Dynamics 365",
    description:
      "End-to-end business applications for sales, customer service, and operations.",
    features: [
      "CRM implementation",
      "ERP solutions",
      "Business Central setup",
      "Custom app development",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity Services",
    description:
      "Enterprise-grade security solutions to protect your digital assets and data.",
    features: [
      "Security assessments",
      "Threat detection and response",
      "Identity management",
      "Compliance consulting",
    ],
  },
  {
    icon: Database,
    title: "IT Advisory",
    description:
      "Strategic technology consulting to align IT with business objectives.",
    features: [
      "Digital transformation strategy",
      "Technology roadmap planning",
      "Vendor selection guidance",
      "IT governance frameworks",
    ],
  },
  {
    icon: Monitor,
    title: "Infrastructure Deployment",
    description:
      "Modern infrastructure solutions for scalability and performance.",
    features: [
      "Network design and implementation",
      "Server infrastructure setup",
      "Virtualization solutions",
      "Disaster recovery planning",
    ],
  },
  {
    icon: Settings,
    title: "Business Continuity",
    description:
      "Ensure your business operations remain resilient during disruptions.",
    features: [
      "Backup and recovery solutions",
      "High availability configurations",
      "Business impact analysis",
      "Continuity planning",
    ],
  },
];

const benefits = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Certified professionals with deep industry expertise",
  },
  {
    icon: CheckCircle,
    title: "Proven Track Record",
    description: "500+ successful implementations across industries",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock assistance for critical issues",
  },
];

export default function Services() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="services-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={serviceBanner}
            alt="Our Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Our Services
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="services-list">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              What We Offer
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From cloud solutions to cybersecurity, we provide end-to-end services
              to help your business thrive in the digital age.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="h-full hover-elevate">
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-accent" data-testid="services-benefits">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Why Choose Our Services?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover-elevate">
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <benefit.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-primary" data-testid="services-process">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Process
            </h2>
            <p className="text-lg text-primary-foreground/90">
              A proven methodology for delivering exceptional results
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your needs" },
              { step: "02", title: "Strategy", desc: "Planning the solution" },
              { step: "03", title: "Implementation", desc: "Executing the plan" },
              { step: "04", title: "Support", desc: "Ongoing optimization" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary-foreground/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-primary-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-background" data-testid="services-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-8">
            Contact us today to discuss how we can help transform your business
          </p>
          <Button asChild size="lg" data-testid="services-contact">
            <Link href="/contact">
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
