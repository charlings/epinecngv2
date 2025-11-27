import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  Users,
  TrendingUp,
  BarChart3,
  Zap,
  Settings,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import businessBanner from "@assets/generated_images/tech_consulting_hero_image.png";

const features = [
  {
    icon: Users,
    title: "Dynamics 365 Sales",
    description:
      "Transform your sales process with AI-driven insights, automated workflows, and seamless CRM integration.",
  },
  {
    icon: TrendingUp,
    title: "Marketing Automation",
    description:
      "Create personalized customer journeys, track campaign performance, and drive higher ROI with Dynamics 365 Marketing.",
  },
  {
    icon: BarChart3,
    title: "Business Central",
    description:
      "Comprehensive ERP solution for financial management, supply chain, and business operations.",
  },
  {
    icon: Zap,
    title: "Power Platform",
    description:
      "Build custom applications, automate workflows, and analyze data with low-code tools.",
  },
  {
    icon: Settings,
    title: "Customer Service",
    description:
      "Deliver exceptional customer experiences with omnichannel support and AI-powered assistance.",
  },
  {
    icon: Briefcase,
    title: "Field Service",
    description:
      "Optimize on-site operations with intelligent scheduling, mobile access, and real-time tracking.",
  },
];

const benefits = [
  "Increased sales productivity by up to 40%",
  "Reduced operational costs through automation",
  "360-degree view of customer interactions",
  "Real-time business insights and analytics",
  "Seamless integration with Microsoft 365",
  "Scalable solutions that grow with your business",
];

export default function BusinessSolutions() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="business-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={businessBanner}
            alt="Business Solutions"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Business Solutions
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Transform your business with Microsoft Dynamics 365 and Power Platform
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="business-intro">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Empower Your Business
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Effective Communication and Collaboration improves Employee
                Productivity. Business Solutions like Dynamics 365 give your
                business the competitive advantage needed in today's digital
                marketplace.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of certified Microsoft experts will help you implement,
                customize, and optimize Dynamics 365 solutions tailored to your
                unique business requirements.
              </p>
              <Button asChild size="lg" data-testid="business-contact">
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

      <section className="py-20 px-6 bg-accent" data-testid="business-features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Business Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive solutions for every aspect of your business operations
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

      <section className="py-16 px-6 bg-primary" data-testid="business-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Transform Your Business?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Let our experts help you implement the right business solutions
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="business-cta-contact"
          >
            <Link href="/contact">
              Schedule a Demo <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
