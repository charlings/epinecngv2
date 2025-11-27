import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Globe,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import team1 from "@assets/images/team/team.jpg";
import team2 from "@assets/images/team/team2.jpg";
import team3 from "@assets/images/team/team3.jpg";
import aboutBanner from "@assets/generated_images/tech_consulting_hero_image.png";

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To be the leading technology consulting partner for businesses across Africa, Europe, and North America, transforming enterprises through digital innovation.",
  },
  {
    icon: Heart,
    title: "Core Values",
    description:
      "Integrity, Innovation, Excellence, Client-Focus, and Collaboration guide everything we do at EPINEC.",
  },
];

const stats = [
  { value: "2013", label: "Founded", icon: Award },
  { value: "500+", label: "Clients Served", icon: Users },
  { value: "3", label: "Global Offices", icon: Globe },
  { value: "99%", label: "Client Satisfaction", icon: CheckCircle },
];

const team = [
  {
    name: "Obi Ibeto",
    role: "Group CEO",
    image: team1,
    bio: "Visionary leader with over 15 years of experience in technology consulting and business transformation.",
  },
  {
    name: "Engr. Promise Adebayo",
    role: "Group CTO",
    image: team2,
    bio: "Technical expert specializing in cloud architecture and enterprise solutions with Microsoft technologies.",
  },
  {
    name: "Olubukola Adeboye",
    role: "Group COO",
    image: team3,
    bio: "Operations specialist ensuring seamless delivery of solutions across all our global offices.",
  },
];

const certifications = [
  "Microsoft Gold Partner",
  "Qualys Partner",
  "Palo Alto Networks Partner",
  "Dell Technologies Partner",
  "Breach Secure Now Partner",
];

export default function About() {
  return (
    <main className="flex-1">
      <section className="relative py-24 px-6 bg-primary overflow-hidden" data-testid="about-hero">
        <div className="absolute inset-0 opacity-20">
          <img
            src={aboutBanner}
            alt="About EPINEC"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            About EPINEC
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Technology consulting company delivering innovative solutions since 2013
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="about-story">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Our Story
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                EPINEC is a Technology Consulting Company offering solutions across
                business verticals since 2013. We help Businesses leverage on Modern
                Technologies to reach their full potential.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our business services include Microsoft Cloud Solutions, IT Advisory
                services, Business Continuity, Infrastructure Deployment and
                Cybersecurity. We are a leading Microsoft Partner of Choice
                specializing in consultancy and development of turnkey IT solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With offices in Nigeria, United Kingdom, and the USA, EPINEC provides
                transformed enterprise-wide solutions across the Microsoft Cloud
                Stack including Dynamics 365, Microsoft 365, Azure & AI.
              </p>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6 text-center">
                    <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                    <div className="text-3xl font-bold text-foreground mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-accent" data-testid="about-values">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Purpose
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Guided by our mission, vision, and values, we strive to deliver
              exceptional value to our clients.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="about-why">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Why Choose EPINEC?
            </h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-6 text-muted-foreground">
            <p className="leading-relaxed">
              We deliver "Better Business" through technology solutions that
              prioritize our clients' ability to provide greater overall stakeholder
              experiences, and result in more positive equity.
            </p>
            <p className="leading-relaxed">
              We believe that to excel in the modern competitive marketplace, a
              business needs to focus on having an in-depth understanding of its
              clients, positively engage its employees and ensure smarter systems
              across the board.
            </p>
            <p className="leading-relaxed">
              EPINEC continuously surpasses the expectations of both our clients and
              partners, and we ensure lasting success as we empower their businesses
              to be future-focused, always improving, progressive in thought, best in
              class and creative. Thereby enabling them to become digitally led and
              build a business beyond today.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-primary" data-testid="about-team">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Leadership Team
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Meet the experts driving innovation at EPINEC
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {team.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden max-w-sm w-full bg-white/10 border-white/20 backdrop-blur-sm"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-primary-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary-foreground/80 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-primary-foreground/70">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="about-offices">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Global Presence
            </h2>
            <p className="text-lg text-muted-foreground">
              Serving clients across three continents
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <Globe className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Africa (Nigeria)
                </h3>
                <p className="text-muted-foreground text-sm">
                  6 Kofoworola-Akah Street, Off NNPC Bus-stop, Oke-afa, Ejigbo,
                  Lagos State, Nigeria
                </p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <Globe className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  United Kingdom
                </h3>
                <p className="text-muted-foreground text-sm">
                  Office 149, 182-184 High Street North, East Ham, London E6 2JA,
                  United Kingdom
                </p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <Globe className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  United States
                </h3>
                <p className="text-muted-foreground text-sm">
                  Suite 100, 11720 Amber Park Drive, Alpharetta, GA 30009, USA
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-accent" data-testid="about-cta">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Partner with Us?
          </h2>
          <p className="text-muted-foreground mb-8">
            Let's discuss how EPINEC can help transform your business
          </p>
          <Button asChild size="lg" data-testid="about-contact">
            <Link href="/contact">
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
