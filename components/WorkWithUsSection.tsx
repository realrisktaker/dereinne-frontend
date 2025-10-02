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

  // Slider state and auto-animation (0-100)
  const [slider, setSlider] = useState(20);
  const sliderObj = useRef({ val: slider });
  const sliderTween = useRef<any>(null);

  // Map slider value (0-100) to monthly revenue (₦)
  const monthlyMin = 50000; // ₦50,000
  const monthlyMax = 1000000; // ₦1,000,000
  const monthlyRevenue = Math.round(
    monthlyMin + (slider / 100) * (monthlyMax - monthlyMin)
  );

  // Funding estimate mapping: min = monthly * 100, max = monthly * 200
  const fundingMin = Math.round(monthlyRevenue * 100);
  const fundingMax = Math.round(monthlyRevenue * 200);

  const fmt = (value: number) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(value);

  useEffect(() => {
    // create a repeating tween that yoyo's back and forth
    sliderObj.current.val = slider;
    sliderTween.current = gsap.to(sliderObj.current, {
      val: 100,
      duration: 4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      onUpdate: () => {
        setSlider(Math.round(sliderObj.current.val));
      },
    });

    return () => {
      if (sliderTween.current) sliderTween.current.kill();
    };
    // we intentionally want this to run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={sectionRef} className="animate-section bg-white min-h-screen braille-bg flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="py-12">
            <h2 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              {titleText}
              <span className="ml-1 inline-block w-0.5 h-8 bg-primary animate-pulse"></span>
            </h2>
            <p ref={contentRef} className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Partner with us as your agency of record and we'll manage your entire creator ecosystem, from platform strategy to talent relationships. Or bring us in project by project when you need our expertise on specific campaigns or creator activations. Either way, we're managing the complexity so you can focus on results.
            </p>
            <div className="mt-8">
              <a className="inline-flex items-center px-5 py-3 rounded-full bg-emerald-800 text-white text-sm font-medium shadow" href="#contact">
                Apply now
              </a>
            </div>
          </div>

          {/* Billing preference card */}
          <div className="py-12 flex justify-center">
            <div className="w-full max-w-md bg-lime-200 rounded-2xl p-6 shadow-lg relative" style={{ background: 'linear-gradient(180deg,#e6ff3a 0%, #d9f23b 100%)' }}>
              <h3 className="text-sm text-gray-700 font-semibold">Billing preference</h3>

              <div className="mt-4">
                <div className="text-4xl font-extrabold text-gray-900">{fmt(monthlyRevenue)}</div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 h-2 rounded-lg overflow-hidden">
                    <div className="h-2 bg-emerald-900" style={{ width: `${slider}%` }} />
                  </div>
                  {/* small thumb indicator */}
                  <div className="relative mt-2">
                    <div className="absolute left-0 right-0 flex" style={{ left: `${slider}%`, transform: 'translateX(-50%)' }}>
                      <div className="w-4 h-4 bg-emerald-900 rounded-full shadow-md" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-sm text-gray-800">
                <div>Your estimated ROI</div>
                <div className="text-xl font-bold mt-2">{fmt(fundingMin)} - {fmt(fundingMax)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkWithUsSection;