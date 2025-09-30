import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const CreatorMarketingSection = () => {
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
    <section ref={sectionRef} className="animate-section bg-secondary/5 min-h-screen flex items-center">
      <div className="container mx-auto px-4 text-center">
        <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-primary">
          Creator marketing is what we know how to do best
        </h2>
        <p ref={paragraphRef} className="text-lg md:text-xl max-w-4xl mx-auto text-muted-foreground">
          There are a lot of good influencer marketing agencies out there, but no one does it with the brand-thinking, platform acumen and specialist flair of Dereinne.
        </p>
      </div>
    </section>
  );
};

export default CreatorMarketingSection;