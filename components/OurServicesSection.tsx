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
import ServiceCardCarousel from "./ServiceCardCarousel";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const OurServicesSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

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
    <section ref={sectionRef} className="animate-section bg-[#dfe6c9] py-20">
      <div className="container mx-auto px-4">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-extrabold text-center mb-8 text-gray-900">
          Our services
        </h2>

        {/* soft rounded panel that holds the cards */}
        <div className="rounded-2xl bg-[#f6f7f5] p-6 md:p-10 shadow-md">
          {/* Mobile Carousel - Only show on mobile screens */}
          <div className="md:hidden">
            <ServiceCardCarousel services={services.slice(0, 4)} />
          </div>

          {/* Desktop Grid - Only show on medium and larger screens */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`flex flex-col h-full rounded-2xl transition-shadow duration-300 overflow-hidden ${index === 1
                      ? "bg-[#d4f03a] text-black shadow-2xl"
                      : "bg-white shadow-md hover:shadow-lg"
                    }`}
                >
                  <div className="p-6 flex flex-col flex-grow">
                    <CardHeader className="p-0 pb-4">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-md flex items-center justify-center ${index === 1 ? 'bg-white/95' : 'bg-gray-100'}`}>
                          <IconComponent className={`w-5 h-5 ${index === 1 ? 'text-gray-900' : 'text-gray-500'}`} />
                        </div>
                        <CardTitle className="text-lg font-bold text-gray-900">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 flex-grow mt-4">
                      <p className="text-gray-700">{service.body}</p>
                    </CardContent>
                    <CardFooter className="p-0 pt-6">
                      <Button className={`${index === 1 ? 'bg-black text-yellow-300 hover:opacity-95' : 'bg-yellow-50 text-black border border-yellow-200 hover:bg-yellow-100'} w-full`}>{service.cta}</Button>
                    </CardFooter>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* More Services Button - Only show on mobile screens */}
          <div className="md:hidden mt-8 flex justify-center">
            <Button className="px-6 py-3 rounded-full bg-black text-yellow-300 hover:opacity-95">
              More services
            </Button>
          </div>

          {/* More Services Card - Only show on medium and larger screens */}
          <div className="hidden md:block mt-8 flex justify-center">
            <Card className="w-full max-w-md bg-white shadow-md hover:shadow-lg rounded-2xl">
              <div className="p-6">
                <CardHeader className="p-0 pb-4">
                  <CardTitle className="text-lg font-bold text-gray-900">More services</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                  <p className="text-gray-700">Explore our full range of marketing services tailored to your business needs.</p>
                </CardContent>
                <CardFooter className="p-0 pt-6">
                  <Button className="w-full bg-black text-yellow-300 hover:opacity-95">
                    View all services
                  </Button>
                </CardFooter>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServicesSection;