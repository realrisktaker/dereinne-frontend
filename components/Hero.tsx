"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const logoRef = useRef(null);
  const headlineRef = useRef(null);
  const countdownRef = useRef(null);
  const ctaRef = useRef(null);

  

  const calculateCountdown = () => {
    const launchDate = new Date("2025-10-04T00:00:00").getTime();
    const now = new Date().getTime();
    const distance = launchDate - now;

    if (distance < 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, launched: true };
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, launched: false };
  };

  const [countdown, setCountdown] = useState(calculateCountdown());

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logoRef.current && headlineRef.current) {
      gsap.fromTo(
        [logoRef.current, headlineRef.current],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out",
        }
      );
    }
  }, []);

  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center justify-center overflow-hidden"
      style={{ 
        backgroundImage: "url('/dereinne-hero-section-bg.jpg')", 
        backgroundSize: 'cover', 
        backgroundPosition: 'center'
      }}
    >
      {/* Optional: Add a semi-transparent overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
      
      <div className="container mx-auto text-center relative z-10 px-4 py-20">
        <div ref={logoRef}>
          <img
            src="/dereinne-logo-simple.svg"
            alt="Dereinne Logo"
            className="h-24 md:h-32 w-auto mx-auto"
          />
        </div>
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 text-balance"
        >
          Nurture influence
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty">
          Built for brand owners who see influence as more than hype. Dereinne helps you nurture long-term value for
          your products using creators and influencers.
        </p>
        <div ref={countdownRef} className="text-white text-2xl md:text-4xl mb-8">
          {countdown.launched ? (
            "Launched!"
          ) : (
            <>
             ⏰ {countdown.days}d {countdown.hours}h {countdown.minutes}m{" "}
              {countdown.seconds}s
            </>
          )}
        </div>
        <div ref={ctaRef} className="max-w-xl mx-auto">
          
          <p className="text-sm font-bold mt-4 mb-2" style={{ color: "var(--accent)" }}>Become one of our earliest believers</p>
          <button
            data-tally-open="npgLOy"
            data-tally-emoji-text=""
            data-tally-emoji-animation=""
            className="mt-4 inline-flex items-center bg-secondary px-6 py-3 text-sm font-medium text-primary-foreground cursor-pointer rounded-full border-2 border-transparent transition-all duration-300 hover:bg-secondary/90 hover:border-[#7bba91]/50 focus:border-[#7bba91]/50"
          >
            Count me In
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
