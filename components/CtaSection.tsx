import { Button } from "./ui/button";
import { useRef } from "react";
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
      // Section entrance
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );

      // Title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: titleRef.current, start: "top 85%" },
        }
      );

      // Paragraph
      gsap.fromTo(
        paragraphRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.35,
          ease: "power3.out",
          scrollTrigger: { trigger: paragraphRef.current, start: "top 85%" },
        }
      );

      // Button
      gsap.fromTo(
        buttonRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.out",
          scrollTrigger: { trigger: buttonRef.current, start: "top 85%" },
        }
      );
    },
    { scope: sectionRef }
  );

  // Combined gradient + subtle vertical stripes to match the provided image
  const bgStyle: React.CSSProperties = {
    backgroundImage:
      "linear-gradient(90deg,#ff7a6b 0%,#ff5a91 35%,#ff6b6b 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 12px, transparent 12px 24px)",
    backgroundBlendMode: "normal",
  };

  return (
    <section
      ref={sectionRef}
      className="relative text-white min-h-[70vh] flex items-center overflow-hidden"
      style={bgStyle}
    >
      {/* Left curtain overlay: covers left 50% with a curtain-like gradient + vertical stripes */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-full"
        style={{
          width: "40%",
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.08) 35%, rgba(255,255,255,0) 100%), repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 18px, transparent 18px 36px)",
          mixBlendMode: "normal",
        }}
      />
      <div className="container mx-auto px-6 py-20 flex flex-col items-center text-center">
        <div ref={titleRef} className="flex flex-col items-center gap-4 md:gap-10 md:flex-row">
          {/* Arrow */}
          <div className="flex-shrink-0" aria-hidden>
            <svg
              width="100"
              height="100"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path d="M2 12h16" stroke="white" strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter" />
              <path d="M13 5l7 7-7 7" stroke="white" strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter" />
            </svg>
          </div>

          {/* Small pre-title (preserve previous content) */}
          <div className="w-full">


            {/* Large two-line heading */}
            <h2 className="leading-none font-extrabold text-white">
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">Build brand</span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">love with us</span>
            </h2>
          </div>
        </div>

        <p
          ref={paragraphRef}
          className="mt-8 max-w-3xl text-sm sm:text-base md:text-lg text-white/90"
        >
          Partner with Dereinne to elevate your brand's influence and achieve measurable growth through authentic creator
          partnerships.
        </p>

        <div ref={buttonRef} className="mt-10">
          <Button size="lg" className="bg-white text-[#ff4b6b] hover:opacity-95 px-8 py-3 text-lg"
            onClick={(e) => {
              e.preventDefault();
              (window as any).zforms_open_window('https://forms.zohopublic.com/meetdere1/form/DereinneWebsiteForm/formperma/YDDNDdCX0IwAhNthztw0MID4axLJB9Dl6BpRXPmYluQ', 648, 700);
            }}
          >
            Contact sales
          </Button>
        </div>
      </div>
   
    </section>
  );
};

export default CtaSection;