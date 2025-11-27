import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Cpu,
  Brain,
  Target,
  BarChart3,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import sypherBanner from "@assets/generated_images/ai_technology_hero_image.png";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning algorithms analyze your business environment to identify vulnerabilities and risks.",
  },
  {
    icon: Target,
    title: "Tailored Recommendations",
    description:
      "Get customized cybersecurity solutions specifically designed for your unique business requirements.",
  },
  {
    icon: BarChart3,
    title: "Risk Assessment",
    description:
      "Comprehensive risk scoring and prioritization to focus on what matters most for your security.",
  },
  {
    icon: Shield,
    title: "Implementation Roadmap",
    description:
      "Step-by-step guidance for implementing recommended security measures effectively.",
  },
  {
    icon: Zap,
    title: "Real-Time Insights",
    description:
      "Continuous monitoring and updates as your business evolves and new threats emerge.",
  },
  {
    icon: Cpu,
    title: "Integration Ready",
    description:
      "Seamlessly integrates with your existing security infrastructure and tools.",
  },
];

const benefits = [
  "Personalized security recommendations",
  "Reduced decision-making complexity",
  "Faster time to protection",
  "Cost-optimized solutions",
  "Continuous improvement suggestions",
  "Industry-specific compliance guidance",
];

const howItWorks = [
  {
    step: "01",
    title: "Assessment",
    description: "We analyze your current security posture, infrastructure, and business needs.",
  },
  {
    step: "02",
    title: "AI Analysis",
    description: "EPINEC Sypher processes your data through advanced AI algorithms.",
  },
  {
    step: "03",
    title: "Recommendations",
    description: "Receive tailored security solutions prioritized by risk and impact.",
  },
  {
    step: "04",
    title: "Implementation",
    description: "Our team helps you deploy the recommended solutions effectively.",
  },
];

export default function SypherSolutions() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="sypher-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={sypherBanner}
            alt="EPINEC Sypher"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            EPINEC Sypher
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            AI-Powered Cybersecurity Recommendations Tailored for Your Business
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="sypher-intro">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                The Future of Cybersecurity
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                EPINEC Sypher is our next-generation Artificial Intelligence
                powered recommendation engine that gives your business the
                Cybersecurity solutions specifically designed with you in mind.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By analyzing your unique business environment, industry requirements,
                and threat landscape, Sypher delivers personalized security
                recommendations that maximize protection while optimizing costs.
              </p>
              <Button asChild size="lg" data-testid="sypher-contact">
                <Link href="/contact">
                  Try EPINEC Sypher <ArrowRight className="ml-2 h-5 w-5" />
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

      <section className="py-20 px-6 bg-accent" data-testid="sypher-how">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              How EPINEC Sypher Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A simple four-step process to personalized security
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="sypher-features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Cutting-edge capabilities that set EPINEC Sypher apart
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

      <section className="py-16 px-6 bg-primary" data-testid="sypher-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Experience AI-Powered Security?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Get personalized cybersecurity recommendations for your business
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="sypher-cta-contact"
          >
            <Link href="/contact">
              Request Demo <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
