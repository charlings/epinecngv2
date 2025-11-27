import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Trophy, Star, ArrowRight } from "lucide-react";

import portfolioBanner from "@assets/generated_images/tech_consulting_hero_image.png";

const achievements = [
  {
    year: "2023",
    title: "Microsoft Gold Partner",
    description: "Recognized as a top-tier Microsoft partner for cloud solutions and implementation excellence.",
    category: "Partnership",
  },
  {
    year: "2022",
    title: "Best IT Consulting Firm - Nigeria",
    description: "Awarded by Nigeria Tech Awards for outstanding contributions to enterprise technology adoption.",
    category: "Award",
  },
  {
    year: "2022",
    title: "Qualys Top Partner - Africa",
    description: "Leading cybersecurity implementations across the African continent.",
    category: "Partnership",
  },
  {
    year: "2021",
    title: "Digital Transformation Excellence",
    description: "Recognized for successful cloud migration projects for major financial institutions.",
    category: "Award",
  },
  {
    year: "2020",
    title: "Dell Technologies Partner",
    description: "Strategic partnership for infrastructure solutions across West Africa.",
    category: "Partnership",
  },
  {
    year: "2019",
    title: "Top 10 IT Consultants - West Africa",
    description: "Featured in IT Industry Report for exceptional service delivery.",
    category: "Recognition",
  },
];

const clients = [
  {
    name: "Providus Bank",
    industry: "Banking",
    description: "Digital transformation and Microsoft 365 implementation",
    testimonial: "EPINEC has been instrumental in our growth as Nigeria's foremost Digital Bank.",
  },
  {
    name: "FAMFA Oil",
    industry: "Oil & Gas",
    description: "Technology modernization using Microsoft Technologies",
    testimonial: "Since 2014, EPINEC has been our trusted partner supporting our technology modernization.",
  },
  {
    name: "Sterling Bank",
    industry: "Banking",
    description: "Cloud infrastructure and security solutions",
    testimonial: "EPINEC delivered enterprise-grade solutions that transformed our IT infrastructure.",
  },
  {
    name: "Sahara Group",
    industry: "Energy",
    description: "Business continuity and disaster recovery",
    testimonial: "Their expertise in business continuity planning has been invaluable.",
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "10+", label: "Industry Awards" },
  { value: "99%", label: "Client Retention" },
];

export default function Portfolio() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="portfolio-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={portfolioBanner}
            alt="Awards and Achievements"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Awards & Achievements
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            A decade of excellence in technology consulting
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-background" data-testid="portfolio-stats">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-accent" data-testid="portfolio-achievements">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Recognition & Partnerships
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our commitment to excellence has been recognized by industry leaders
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="h-full hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {achievement.category === "Award" ? (
                        <Trophy className="h-6 w-6 text-primary" />
                      ) : achievement.category === "Partnership" ? (
                        <Award className="h-6 w-6 text-primary" />
                      ) : (
                        <Star className="h-6 w-6 text-primary" />
                      )}
                    </div>
                    <Badge variant="secondary">{achievement.year}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {achievement.description}
                  </p>
                  <Badge
                    variant="outline"
                    className="mt-4"
                  >
                    {achievement.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="portfolio-clients">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Client Success Stories
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Trusted by leading organizations across industries
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {clients.map((client, index) => (
              <Card key={index} className="h-full hover-elevate">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {client.name}
                      </h3>
                      <Badge variant="secondary" className="mt-1">
                        {client.industry}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {client.description}
                  </p>
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    "{client.testimonial}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-primary" data-testid="portfolio-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Join hundreds of satisfied clients who trust EPINEC with their technology needs
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="portfolio-contact"
          >
            <Link href="/contact">
              Get In Touch <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
