import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const IntelligentMarketingSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);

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

      // Animation for paragraph
      gsap.fromTo(
        paragraphRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: paragraphRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="animate-section bg-white text-primary min-h-screen flex items-center polka-dot-bg">
      <div className="container mx-auto px-4 text-center">
        <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
          Intelligent creator marketing made for an era of artificial intelligence
        </h2>
        <p ref={paragraphRef} className="text-lg md:text-xl max-w-4xl mx-auto text-muted-foreground">
          Our brand-first thinking ensures that we deliver creator or influencer campaigns that understand the nuances of your industry and that meet your specific business objectives.
        </p>
      </div>
    </section>
  );
};

export default IntelligentMarketingSection;