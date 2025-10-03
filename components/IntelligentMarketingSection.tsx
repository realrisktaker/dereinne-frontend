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
    <section ref={sectionRef} className="animate-section bg-white text-primary py-16 pb-40 px-4 sm:px-6 md:px-8 lg:px-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-left">
              Intelligent creator marketing made for an era of <span className="text-gray-500">artificial intelligence</span>
            </h2>
          </div>
          <div className="lg:w-1/2">
            <p ref={paragraphRef} className="text-lg md:text-xl text-muted-foreground text-left">
              Our brand-first thinking ensures that we deliver creator or influencer campaigns that understand the nuances of your industry and that meet your specific business objectives.
            </p>
          </div>
        </div>
        
        <div className="mt-16 flex justify-center relative">
          <img 
            src="/intelligent-marketing-image.png" 
            alt="Intelligent Marketing Dashboard" 
            className="w-full max-w-2xl h-auto overflow-hidden scale-125 sm:scale-150 -z-10 mt-16 rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default IntelligentMarketingSection;