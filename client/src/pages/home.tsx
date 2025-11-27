import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  Shield,
  Briefcase,
  Cpu,
  ArrowRight,
  Quote,
  Users,
  Award,
  Globe,
  CheckCircle,
  Target,
  Lightbulb,
  Handshake,
} from "lucide-react";

import heroImage1 from "@assets/generated_images/tech_consulting_hero_image.png";
import heroImage2 from "@assets/generated_images/cloud_solutions_hero_image.png";
import heroImage3 from "@assets/generated_images/cybersecurity_hero_image.png";
import heroImage4 from "@assets/generated_images/ai_technology_hero_image.png";

import team1 from "@assets/images/team/team.jpg";
import team2 from "@assets/images/team/team2.jpg";
import team3 from "@assets/images/team/team3.jpg";

import client1 from "@assets/images/client/client1.png";
import client2 from "@assets/images/client/client2.png";
import client3 from "@assets/images/client/client3.png";
import client4 from "@assets/images/client/client4.png";
import client5 from "@assets/images/client/client5.png";

import customer1 from "@assets/images/customer/cus1.jfif";
import customer2 from "@assets/images/customer/cus2.png";
import customer3 from "@assets/images/customer/cus3.jfif";
import customer4 from "@assets/images/customer/cus4.jfif";
import customer5 from "@assets/images/customer/cus5.jfif";
import customer6 from "@assets/images/customer/cus6.png";
import customer7 from "@assets/images/customer/cus7.png";
import customer8 from "@assets/images/customer/cus8.png";
import customer9 from "@assets/images/customer/cus9.png";

import microsoftLogo from "@assets/images/logo/mic.png";
import dellLogo from "@assets/images/logo/dell logo.png";
import cspLogo from "@assets/images/logo/CSP.png";
import nimbleLogo from "@assets/images/logo/Nimble.png";

const heroSlides = [
  {
    image: heroImage1,
    title: "Trust Us with Your Business Solutions",
    description:
      "Effective Communication and Collaboration improves Employee Productivity. Business Solutions like Dynamics 365 give your business the competitive advantage.",
    link: "/solutions/business",
    linkText: "Explore More",
  },
  {
    image: heroImage2,
    title: "For Your Cloud Solutions",
    description:
      "Break Business Barriers, Empower your employees, Optimize your Operation and Transform your Products and Supply Chain.",
    link: "/solutions/cloud",
    linkText: "Learn More",
  },
  {
    image: heroImage3,
    title: "For Your Cybersecurity Solutions",
    description:
      "Protect your users, applications and identity from threats by deploying next generation cybersecurity solutions.",
    link: "/solutions/cybersecurity",
    linkText: "Discover More",
  },
  {
    image: heroImage4,
    title: "Introducing EPINEC Sypher",
    description:
      "Next generation Artificial Intelligence powered recommendation engine that gives your business the Cybersecurity solutions specifically designed with you in mind.",
    link: "/solutions/sypher",
    linkText: "Learn More",
  },
];

const solutions = [
  {
    icon: Briefcase,
    title: "Business Solutions",
    description:
      "Leverage Microsoft Dynamics 365 and Power Platform to streamline operations and boost productivity.",
    href: "/solutions/business",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Transform your infrastructure with Azure cloud services for scalability and efficiency.",
    href: "/solutions/cloud",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions and threat detection.",
    href: "/solutions/cybersecurity",
  },
  {
    icon: Cpu,
    title: "EPINEC Sypher",
    description:
      "AI-powered recommendation engine for tailored cybersecurity solutions.",
    href: "/solutions/sypher",
  },
];

const stats = [
  { value: "10+", label: "Years Experience", icon: Award },
  { value: "500+", label: "Clients Served", icon: Users },
  { value: "3", label: "Global Offices", icon: Globe },
  { value: "99%", label: "Client Satisfaction", icon: CheckCircle },
];

const counterStats = [
  { value: "15+", label: "Countries Served" },
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Certified Experts" },
  { value: "24/7", label: "Support Available" },
];

const team = [
  { name: "Obi Ibeto", role: "Group CEO", image: team1 },
  { name: "Engr. Promise Adebayo", role: "Group CTO", image: team2 },
  { name: "Olubukola Adeboye", role: "Group COO", image: team3 },
];

const testimonials = [
  {
    quote:
      "EPINEC has been our in-house Microsoft Cloud Solutions Provider for four years, they have been instrumental in our Digital Transformations efforts and our growth as Nigeria's foremost Digital Bank.",
    name: "O'Bukola Ajetunmobi",
    role: "CIO Providus Bank Plc, Nigeria",
  },
  {
    quote:
      "Since 2014, EPINEC has been our trusted partner at FAMFA Oil. We have become strategic partners as they continue to support our technology modernization using Microsoft Technologies.",
    name: "Del Alakija",
    role: "CEO Famfa Oil, Houston, Texas",
  },
  {
    quote:
      "EPINEC's expansion from Nigeria to the United Kingdom and United States is very commendable. I wish them well.",
    name: "Prof. Bart Nnaji",
    role: "Former Minister of Power, Nigeria",
  },
  {
    quote:
      "EPINEC has consistently delivered on their promises. Their understanding of Microsoft technologies and implementation expertise has been invaluable to our banking operations.",
    name: "Technology Director",
    role: "Globus Bank, Nigeria",
  },
  {
    quote:
      "The team at EPINEC brings not just technical expertise but also strategic thinking that helps us achieve our digital transformation goals effectively.",
    name: "IT Manager",
    role: "Sterling Bank, Nigeria",
  },
  {
    quote:
      "Working with EPINEC on our cloud migration was seamless. Their professionals demonstrated deep knowledge and commitment to our success.",
    name: "CTO",
    role: "Sahara Group, Nigeria",
  },
];

const partnerLogos = [client1, client2, client3, client4, client5];
const customerLogos = [customer1, customer2, customer3, customer4, customer5, customer6, customer7, customer8, customer9];
const technologyPartners = [microsoftLogo, dellLogo, cspLogo, nimbleLogo];

const whyChooseUs = [
  {
    icon: Target,
    title: "Client-Focused Approach",
    description: "We prioritize understanding your unique business needs and deliver solutions tailored specifically for you.",
  },
  {
    icon: Lightbulb,
    title: "Innovation-Driven",
    description: "We continuously adopt the latest technologies to ensure your business stays ahead of the competition.",
  },
  {
    icon: Handshake,
    title: "Long-term Partnership",
    description: "We build lasting relationships with our clients, providing ongoing support and strategic guidance.",
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <main className="flex-1">
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden" data-testid="hero-section">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </div>
        ))}

        <div className="relative z-20 h-full max-w-7xl mx-auto px-6 flex items-center">
          <div className="max-w-2xl space-y-6">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
              {heroSlides[currentSlide].description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30"
                data-testid="hero-get-started"
              >
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent backdrop-blur-sm border-white/50 text-white hover:bg-white/20"
                data-testid="hero-explore"
              >
                <Link href={heroSlides[currentSlide].link}>
                  {heroSlides[currentSlide].linkText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
            data-testid="hero-prev"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                data-testid={`hero-dot-${index}`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
            data-testid="hero-next"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="why-epinec-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-6"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Why EPINEC?
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              We deliver "Better Business" through technology solutions that
              prioritize our clients' ability to provide greater overall stakeholder
              experiences, and result in more positive equity. We believe that to
              excel in the modern competitive marketplace, a business needs to
              focus on having an in-depth understanding of its clients, positively
              engage its employees and ensure smarter systems across the board.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-primary" data-testid="about-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2
                className="text-3xl sm:text-4xl font-bold text-primary-foreground"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                About Us
              </h2>
              <p className="text-primary-foreground/90 leading-relaxed">
                EPINEC is a Technology Consulting Company offering solutions
                across business verticals since 2013. We help Businesses leverage
                on Modern Technologies to reach their full potential. Our business
                services include Microsoft Cloud Solutions, IT Advisory services,
                Business Continuity, Infrastructure Deployment and Cybersecurity.
              </p>
              <p className="text-primary-foreground/90 leading-relaxed">
                Security is top of mind for most of our customers, with the help
                of our technical partners Qualys, Breach Secure Now and Palo Alto
                Networks, we are offering our customers next generation
                Cybersecurity Services so they can secure their digital way of life.
              </p>
              <p className="text-primary-foreground/90 leading-relaxed">
                EPINEC continuously surpasses the expectations of both our clients and
                partners, ensuring lasting success as we empower businesses to be
                future-focused, always improving, progressive in thought, and best in class.
              </p>
              <Button
                asChild
                variant="secondary"
                size="lg"
                data-testid="about-learn-more"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-white/10 border-white/20 backdrop-blur-sm"
                >
                  <CardContent className="p-6 text-center">
                    <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary-foreground" />
                    <div className="text-3xl font-bold text-primary-foreground mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-primary-foreground/80">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-accent" data-testid="counter-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {counterStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="solutions-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              EPINEC is a leading Microsoft Partner of Choice specializing in
              consultancy and development of turnkey IT solutions. With offices in
              Nigeria, United Kingdom, and the USA.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className="group hover-elevate transition-all duration-300"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <solution.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {solution.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {solution.description}
                  </p>
                  <Link
                    href={solution.href}
                    className="inline-flex items-center text-primary font-medium text-sm hover:gap-2 transition-all"
                    data-testid={`solution-${solution.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-card border-y border-border" data-testid="team-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Executive Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the leaders driving innovation at EPINEC
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {team.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden max-w-sm w-full hover-elevate"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <CardContent className="p-6 text-center bg-primary">
                  <h3 className="text-xl font-semibold text-primary-foreground">
                    {member.name}
                  </h3>
                  <p className="text-primary-foreground/80">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-background" data-testid="testimonials-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-12"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            What Our Clients Say
          </h2>
          <div className="relative min-h-[300px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentTestimonial
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <Card className="p-8 sm:p-12">
                  <Quote className="h-12 w-12 mx-auto mb-6 text-primary/30" />
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTestimonial
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                data-testid={`testimonial-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-accent" data-testid="partners-section">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-foreground font-semibold text-xl mb-8">
            Technology Partners
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-12">
            {technologyPartners.map((partner, index) => (
              <img
                key={index}
                src={partner}
                alt={`Technology Partner ${index + 1}`}
                className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
                decoding="async"
                data-testid={`tech-partner-logo-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-card border-y border-border" data-testid="clients-section">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-muted-foreground font-medium mb-8">
            Trusted by Leading Organizations
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {partnerLogos.map((client, index) => (
              <img
                key={index}
                src={client}
                alt={`Client ${index + 1}`}
                className="h-12 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                loading="lazy"
                decoding="async"
                data-testid={`client-logo-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-background" data-testid="customers-section">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-center text-foreground font-semibold text-xl mb-8">
            Our Valued Customers
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {customerLogos.map((customer, index) => (
              <img
                key={index}
                src={customer}
                alt={`Customer ${index + 1}`}
                className="h-14 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
                decoding="async"
                data-testid={`customer-logo-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-primary" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Let Us Serve Your Business Today
          </h2>
          <p className="text-primary-foreground/90 mb-8">
            Ready to transform your business with cutting-edge technology solutions?
          </p>
          <Button
            asChild
            variant="secondary"
            size="lg"
            data-testid="cta-start-now"
          >
            <Link href="/contact">Start Now</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
