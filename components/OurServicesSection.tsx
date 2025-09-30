import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { 
  Zap, 
  TrendingUp, 
  Infinity, 
  Gift, 
  Users, 
  UserCheck, 
  Sparkles, 
  Pencil 
} from 'lucide-react';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const OurServicesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);

  // Services data with icons
  const services = [
    {
      title: "Quick-turn content",
      body: "For brands that need just one-off brand promotion by creators or influencers, no long term baggage, just quick and effective content that lands the essence of your product to a waiting audience.",
      cta: "Get started",
      icon: Zap,
    },
    {
      title: "Paid amplification",
      body: "This is organic content enjoying a turbo boost. No more praying for algorithms to favour your content, our paid experts help you maximise ROI, no gimmick, just unmatched know-how.",
      cta: "Get started",
      icon: TrendingUp,
    },
    {
      title: "Always-on",
      body: "A simple but genius way to cut through the noise and build a fanbase for your product from outside-in. We source and manage creators that deliver ongoing content for your brand and fit right into your marketing calendar, monthly or all-year long.",
      cta: "Get started",
      icon: Infinity,
    },
    {
      title: "Product seeding",
      body: "We situate your products right in the middle of culture and create FOMO by placing your iconic products in the hands of niche creators with clout or incredibly powerful influencers with massive buzz.",
      cta: "Get started",
      icon: Gift,
    },
    {
      title: "UGC",
      body: "We turn happy customers into your best marketers on social media, creating authentic stories that sell better than any ad. This is user-generated content the way it should be done!",
      cta: "Get started",
      icon: Users,
    },
    {
      title: "Brand ambassador training & onboarding",
      body: "From signing to shining, we transform A-listers into authentic brand voices. Our elite onboarding ensures your celebrity or up-and-coming ambassadors don't just endorse, they embody your brand story flawlessly.",
      cta: "Get started",
      icon: UserCheck,
    },
    {
      title: "Creator programmes",
      body: "Make creators part of your DNA. We embed authentic voices directly into your business strategy, from your content calendar to ATL, BTL and TTL campaigns. This is long-term collaboration and cultural integration that builds loyal communities and ROI that compounds over time.",
      cta: "Get started",
      icon: Sparkles,
    },
    {
      title: "Content creation",
      body: "Let’s help you build a best-in-class content team, one that can deliver quick, reactive and proactive content, with a test and learn approach. The best part? They are exclusively yours!",
      cta: "Get started",
      icon: Pencil,
    },
  ];

  useGSAP(
    () => {
      // Animation for section entrance
      gsap.fromTo(
        sectionRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Animation for title
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );

      // Animation for cards
      cardRefs.current.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.3 + index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="animate-section bg-white min-h-screen py-20 braille-bg">
      <div className="container mx-auto px-4">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-center mb-16 text-primary">
          Our services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
            <Card 
              key={index} 
              ref={(el) => (cardRefs.current[index] = el)}
              className="service-card flex flex-col h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6 flex flex-col flex-grow">
                <CardHeader className="p-0 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <IconComponent className="w-6 h-6 text-secondary" />
                    <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-0 flex-grow">
                  <p className="text-muted-foreground">{service.body}</p>
                </CardContent>
                <CardFooter className="p-0 pt-6">
                  <Button className="bg-secondary text-primary hover:bg-secondary/90 w-full">
                    {service.cta}
                  </Button>
                </CardFooter>
              </div>
            </Card>
            )})}
        </div>
      </div>
    </section>
  );
};

export default OurServicesSection;