import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex flex-col items-center justify-start pt-8 md:pt-12 lg:pt-20 px-4 md:px-6 lg:px-8"
      style={{ 
        backgroundImage: "url('/dereinne-hero-section-bg.jpg')", 
        backgroundSize: 'cover',  // Exact cover for no-stretch fidelity to screenshot's full-bleed abstracts
        backgroundPosition: 'left 20% top 10%',  // Offsets left for infinity loops prominence, top for orb alignment—matches the asymmetrical crop
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Subtle overlay preserved for text pop, exactly as bg vibrancy demands */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Centered wrapper, max-w tuned for screenshot's tight content block */}
      <div className="relative w-full max-w-5xl mx-auto z-10 text-center flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="max-w-3xl mx-auto"> {/* Changed from mt-24/md:mt-32/lg:mt-40 to center vertically on small screens */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans leading-[0.85] tracking-[-0.03em] mb-2 md:mb-6 font-semibold text-white/80"> {/* Tighter leading/tracking for the condensed, premium feel */}
            We are a social-first advertising agency
          </h1>
          
          <p className="mt-4 md:mt-8 text-base md:text-lg text-white/90 max-w-xl mx-auto px-2 font-sans font-light leading-relaxed"> {/* Slimmer max-w for exact wrap; font-light for uniform subtlety; no bolding here */}
            Dereinne uses the power of influencers and content creators to drive desire, sales and loyalty for your products whether on their platform or yours.
          </p>

          {/* Button: Exact green, full white border, pill shape, soft shadow */}
          <div className="mt-8 md:mt-6 flex justify-center">
            <Button
              asChild
              className="bg-[#7bba91]/90 hover:bg-[#6aa87a]/90 text-white font-medium text-sm md:text-base px-8 py-3 rounded-lg border-2 border-white shadow-[0_4px_8px_rgba(0,0,0,0.2)] transition-all duration-300 no-underline" // Opaque border; reduced shadow intensity for screenshot's gentle lift
            >
              <a 
                href="#contact" 
                onClick={(e) => {
                  e.preventDefault();
                  (window as any).zforms_open_window('https://forms.zohopublic.com/meetdere1/form/DereinneWebsiteForm/formperma/YDDNDdCX0IwAhNthztw0MID4axLJB9Dl6BpRXPmYluQ', 648, 700);
                }}
              >
                Contact sales
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;