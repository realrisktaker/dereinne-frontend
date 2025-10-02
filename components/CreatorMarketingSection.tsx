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
  const webRef = useRef(null);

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

      // Web-style background animation: rotate web and pulse nodes/lines
      if (webRef.current) {
        const webEl = webRef.current as unknown as HTMLElement;

        // faster rotate of the whole web
        gsap.to(webEl, {
          rotation: 10,
          transformOrigin: "50% 50%",
          duration: 6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        // pulse nodes (faster)
        const nodes = webEl.querySelectorAll('.web-node');
        if (nodes.length) {
          gsap.to(nodes, {
            scale: 1.18,
            transformOrigin: '50% 50%',
            duration: 0.6,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: 0.08,
          });
        }

        // fade/pulse connecting lines (faster)
        const lines = webEl.querySelectorAll('.web-line');
        if (lines.length) {
          gsap.to(lines, {
            opacity: 0.22,
            duration: 1.0,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: 0.06,
          });
        }

        // icon motion: quicker subtle y-translate and rotate
        const icons = webEl.querySelectorAll('.web-icon');
        if (icons.length) {
          gsap.to(icons, {
            y: -6,
            rotation: 12,
            transformOrigin: '50% 50%',
            duration: 0.6,
            ease: 'power1.inOut',
            repeat: -1,
            yoyo: true,
            stagger: 0.06,
          });
        }
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="animate-section bg-secondary/5 py-20 flex items-center relative z-20 overflow-hidden"
    >
      {/* Background web SVG (nodes + lines) */}
      <div ref={webRef} className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40 -z-10">
        <svg width="620" height="420" viewBox="0 0 620 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <defs>
            <linearGradient id="webGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <g transform="translate(60,30)">
            {/* central node */}
            <g className="web-node" transform="translate(250,165)">
              <circle cx="0" cy="0" r="18" fill="#60A5FA" />
              {/* central icon (X) */}
              <g className="web-icon" transform="translate(-6,-6)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </g>
            </g>

            {/* surrounding nodes */}
            <g className="web-node" transform="translate(170,90)">
              <circle cx="0" cy="0" r="9" fill="#34D399" />
              <g className="web-icon" transform="translate(-6,-6)">
                {/* Instagram style glyph */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="#fff" />
                  <circle cx="12" cy="12" r="3" fill="#E1306C" />
                </svg>
              </g>
            </g>

            <g className="web-node" transform="translate(330,78)">
              <circle cx="0" cy="0" r="10" fill="#F472B6" />
              <g className="web-icon" transform="translate(-7,-7)">
                {/* TikTok-like glyph */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M9 7c0 0 2-1 4 0v6s1 1.5 3 1" stroke="#010101" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </g>
            </g>

            <g className="web-node" transform="translate(420,150)">
              <circle cx="0" cy="0" r="8" fill="#FBBF24" />
              <g className="web-icon" transform="translate(-6,-6)">
                {/* YouTube glyph */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="2" y="6" width="20" height="12" rx="3" fill="#fff" />
                  <path d="M9 9l6 3-6 3V9z" fill="#EF4444" />
                </svg>
              </g>
            </g>

            <g className="web-node" transform="translate(380,250)">
              <circle cx="0" cy="0" r="10" fill="#60A5FA" />
              <g className="web-icon" transform="translate(-7,-7)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M4 11c2-4 8-4 8-4v10" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </g>
            </g>

            <g className="web-node" transform="translate(220,285)">
              <circle cx="0" cy="0" r="8" fill="#A78BFA" />
              <g className="web-icon" transform="translate(-6,-6)">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 7h18M3 12h12M3 17h6" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </g>
            </g>

            {/* connecting lines */}
            <line className="web-line" x1="250" y1="165" x2="170" y2="90" stroke="url(#webGrad)" strokeWidth="2" strokeOpacity="0.6" />
            <line className="web-line" x1="250" y1="165" x2="330" y2="78" stroke="url(#webGrad)" strokeWidth="2" strokeOpacity="0.6" />
            <line className="web-line" x1="250" y1="165" x2="420" y2="150" stroke="url(#webGrad)" strokeWidth="2" strokeOpacity="0.6" />
            <line className="web-line" x1="250" y1="165" x2="380" y2="250" stroke="url(#webGrad)" strokeWidth="2" strokeOpacity="0.6" />
            <line className="web-line" x1="250" y1="165" x2="220" y2="285" stroke="url(#webGrad)" strokeWidth="2" strokeOpacity="0.6" />

            {/* faint outer ring */}
            <circle cx="250" cy="165" r="110" stroke="#E6F3FF" strokeWidth="1.4" fill="none" opacity="0.6" />
          </g>
        </svg>
      </div>
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-primary">
            Creator marketing is what we know how to do best
          </h2>
          <p ref={paragraphRef} className="text-base md:text-lg max-w-3xl mx-auto text-muted-foreground mb-10">
            There are a lot of good influencer marketing agencies out there, but no one does it with the brand-thinking, platform acumen and specialist flair of Dereinne.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {/* Square Card 1 */}
          <div className="bg-white rounded-2xl shadow-sm p-5 aspect-square flex flex-col justify-between overflow-hidden transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-300 to-yellow-200 flex items-center justify-center shadow-md border">
                {/* Decorative/brand-style SVG */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <circle cx="12" cy="12" r="9" fill="url(#g1)" />
                  <defs>
                    <linearGradient id="g1" x1="0" x2="1">
                      <stop offset="0%" stopColor="#F472B6" />
                      <stop offset="100%" stopColor="#FDE68A" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="-mt-4 -mr-4 opacity-20">
                {/* subtle vector background */}
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <circle cx="36" cy="36" r="28" stroke="#E5E7EB" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Creator-led campaigns</h3>
              <p className="text-sm text-muted-foreground">Short-form concepts, creator briefs and measurable lifts.</p>
            </div>

            <div className="self-end w-full flex items-center justify-between">
              <div className="text-xs text-muted-foreground">Instagram • Reels</div>
              <div className="flex gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="9" stroke="#E1306C" strokeWidth="1.2" fill="#FFF0F6" />
                  <circle cx="12" cy="12" r="3" fill="#E1306C" />
                </svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="4" y="4" width="16" height="16" rx="3" fill="#F9FAFB" stroke="#E5E7EB" />
                  <path d="M8 15l4-3 4 3" stroke="#111827" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
            </div>
          </div>

          {/* Square Card 2 */}
          <div className="bg-white rounded-2xl shadow-sm p-5 aspect-square flex flex-col justify-between overflow-hidden transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-200 to-blue-300 flex items-center justify-center shadow-md border">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 4c6 0 6 6 12 6" stroke="#06B6D4" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M6 20c6 0 6-6 12-6" stroke="#7C3AED" strokeWidth="1.4" strokeLinecap="round" opacity="0.95" />
                </svg>
              </div>
              <div className="-mt-4 -mr-4 opacity-20">
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
                  <rect x="8" y="8" width="56" height="56" rx="8" stroke="#E5E7EB" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Paid & organic</h3>
              <p className="text-sm text-muted-foreground">Creative that works in-feed and in paid funnels.</p>
            </div>

            <div className="self-end w-full flex items-center justify-between">
              <div className="text-xs text-muted-foreground">TikTok • Ads</div>
              <div className="flex gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M9 7c0 0 2-1 4 0v6s1 1.5 3 1" stroke="#010101" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="9" stroke="#E5E7EB" strokeWidth="1" fill="#F8FAFC" />
                </svg>
              </div>
            </div>
          </div>

          {/* Square Card 3 */}
          <div className="bg-white rounded-2xl shadow-sm p-5 aspect-square flex flex-col justify-between overflow-hidden transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-200 to-red-300 flex items-center justify-center shadow-md border">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="3" y="6" width="18" height="12" rx="3" stroke="#EF4444" strokeWidth="1.2" fill="#FFF1F2" />
                  <path d="M10 9l5 3-5 3V9z" fill="#EF4444" />
                </svg>
              </div>
              <div className="-mt-4 -mr-4 opacity-20">
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
                  <path d="M12 36c10-16 40-16 52 0" stroke="#F3F4F6" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Content systems</h3>
              <p className="text-sm text-muted-foreground">Repeatable briefs, edit stacks and pipeline-ready assets.</p>
            </div>

            <div className="self-end w-full flex items-center justify-between">
              <div className="text-xs text-muted-foreground">YouTube • Long-form</div>
              <div className="flex gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M10 9l5 3-5 3V9z" fill="#EF4444" />
                </svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="#E5E7EB" />
                </svg>
              </div>
            </div>
          </div>

          {/* Square Card 4 */}
          <div className="bg-white rounded-2xl shadow-sm p-5 aspect-square flex flex-col justify-between overflow-hidden transform transition hover:-translate-y-1">
            <div className="flex items-start justify-between">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-200 to-emerald-300 flex items-center justify-center shadow-md border">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="4" y="6" width="16" height="12" rx="2" fill="#ECFCCB" stroke="#10B981" />
                  <path d="M6 16v-4l4-2 4 3 4-5v8" stroke="#059669" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
              <div className="-mt-4 -mr-4 opacity-20">
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
                  <path d="M18 40c6-8 18-12 36-8" stroke="#F0FDF4" strokeWidth="2" />
                </svg>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-2">Analytics & ROI</h3>
              <p className="text-sm text-muted-foreground">Campaign metrics, attribution and creator ROI models.</p>
            </div>

            <div className="self-end w-full flex items-center justify-between">
              <div className="text-xs text-muted-foreground">Dashboard • Tracking</div>
              <div className="flex gap-2 items-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="3" y="6" width="18" height="12" rx="2" stroke="#D1FAE5" fill="#ECFDF5" />
                  <path d="M7 15v-4l3-2 3 3 4-6" stroke="#10B981" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M4 16h16M4 12h10M4 8h6" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorMarketingSection;