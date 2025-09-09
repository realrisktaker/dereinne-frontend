"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const logoRef = useRef(null);
  const headlineRef = useRef(null);
  const countdownRef = useRef(null);
  const ctaRef = useRef(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const saveEmail = (emailToSave: string) => {
    try {
      setStatus("saving");
      const key = "dereinne_waitlist_emails";
      const raw = localStorage.getItem(key);
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(emailToSave)) {
        list.push(emailToSave);
        localStorage.setItem(key, JSON.stringify(list));
      }
      setStatus("saved");
      setError(null);
      setEmail("");
      setTimeout(() => setStatus("idle"), 1600);
    } catch (err) {
      setStatus("error");
      setError("Could not save your email. Please try again.");
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    const trimmed = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed) {
      setError("Email is required");
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setError("Please enter a valid email address");
      return;
    }
    saveEmail(trimmed);
  };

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
             ⏰ {countdown.days}d {countdown.hours}h {countdown.minutes}m{" "}
              {countdown.seconds}s
            </>
          )}
        </div>
        <div ref={ctaRef} className="max-w-xl mx-auto">
          <p className="text-sm font-bold mt-4 mb-2" style={{ color: "var(--accent)" }}>Become one of our earliest believers</p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <div className="w-full">
              <div className="mx-auto w-full">
                <div className="flex w-full rounded-full overflow-hidden border-2 border-white/20">
                  <input
                    aria-label="Email for waitlist"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 text-black bg-white/95 placeholder:text-black/40 outline-none focus:border-[#7bba91]"
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center bg-secondary px-6 py-3 text-sm font-medium text-primary-foreground cursor-pointer hover:bg-secondary/90"
                    aria-live="polite"
                  >
                    {status === "saving" ? "Saving..." : "Count me in"}
                  </button>
                </div>
              </div>

              {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
              {status === "saved" && <p className="mt-2 text-sm text-green-200">Thanks🎉 you’re  now on the list.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
