import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const CategoryAgnosticSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const listRefs = useRef([]);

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

      // Animation for subtitle
      gsap.fromTo(
        subtitleRef.current,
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
            trigger: subtitleRef.current,
            start: "top 80%",
          },
        }
      );

      // Animation for list items
      listRefs.current.forEach((list, index) => {
        gsap.fromTo(
          list,
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.5 + index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: list,
              start: "top 85%",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="animate-section bg-secondary/5 min-h-screen polka-dot-bg flex items-center py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 ref={titleRef} className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary">
          We are category-agnostic
        </h2>
        <p ref={subtitleRef} className="text-xl text-center mb-16 text-muted-foreground">Industries we serve:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-primary">
          <ul ref={(el) => (listRefs.current[0] = el)} className="space-y-4">
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Food and beverages</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">FMCG (Fast-Moving Consumer Goods)</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Fashion & Beauty</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">E-commerce & retail</li>
          </ul>
          <ul ref={(el) => (listRefs.current[1] = el)} className="space-y-4">
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Travel & hospitality</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Technology & Electronics</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Financial Services</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Entertainment & Media</li>
          </ul>
          <ul ref={(el) => (listRefs.current[2] = el)} className="space-y-4">
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Automotive & Mobility</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">NGOs, Advocacy & Government Programmes</li>
            <li className="industry-item py-2 px-4 bg-white rounded-lg shadow-sm">Fitness and health</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CategoryAgnosticSection;