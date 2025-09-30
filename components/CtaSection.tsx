import { Button } from "./ui/button";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const CtaSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);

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

      // Animation for button
      gsap.fromTo(
        buttonRef.current,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="animate-section bg-primary text-white min-h-screen flex items-center">
      <div className="container mx-auto px-4 text-center">
        <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
          Ready to build brand love with us?
        </h2>
        <p ref={paragraphRef} className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-muted">
          Partner with Dereinne to elevate your brand's influence and achieve measurable growth through authentic creator partnerships.
        </p>
        <div ref={buttonRef}>
          <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-3 text-lg">
            Contact sales
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;