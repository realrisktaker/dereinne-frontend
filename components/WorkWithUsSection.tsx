import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const WorkWithUsSection = () => {
  const [titleText, setTitleText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const fullTitle = "Work with us your way.";
  
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  // Typing animation effect for title only
  useEffect(() => {
    if (titleIndex < fullTitle.length) {
      const timeout = setTimeout(() => {
        setTitleText(prev => prev + fullTitle[titleIndex]);
        setTitleIndex(prev => prev + 1);
      }, 50); // Speed of typing (50ms per character for title)
      
      return () => clearTimeout(timeout);
    }
  }, [titleIndex, fullTitle]);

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

      // Animation for content
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="animate-section bg-white h-screen braille-bg flex items-center">
      <div className="container mx-auto px-4">
        <div className="h-full flex flex-col justify-center items-center">
          <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 text-center">
            {titleText}
            <span className="ml-1 inline-block w-0.5 h-8 bg-primary animate-pulse"></span>
          </h2>
          <p ref={contentRef} className="text-lg md:text-xl text-muted-foreground max-w-3xl text-center">
            Partner with us as your agency of record and we'll manage your entire creator ecosystem, from platform strategy to talent relationships. Or bring us in project by project when you need our expertise on specific campaigns or creator activations. Either way, we're managing the complexity so you can focus on results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkWithUsSection;