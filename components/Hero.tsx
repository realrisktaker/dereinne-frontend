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
    <section className="hero-background bg-primary py-20 px-4 min-h-screen flex items-center justify-center">
      <div className="container mx-auto text-center">
        <div ref={logoRef}>
          <img
            src="/dereinne-logo-simple.svg"
            alt="Dereinne Logo"
            className="h-24 md:h-32 w-auto mx-auto"
          />
        </div>
        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance"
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
              {countdown.days}d {countdown.hours}h {countdown.minutes}m{" "}
              {countdown.seconds}s
            </>
          )}
        </div>
        <div ref={ctaRef}>
          <a
            href="#" // Placeholder for Zoho Form link
            className="bg-secondary text-primary-foreground px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary/90 transition-colors"
          >
            Count me in
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
