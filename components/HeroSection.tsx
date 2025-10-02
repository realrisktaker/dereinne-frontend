import { Button } from "./ui/button"; // Keeping the Button import, though it's unused in the new design

const HeroSection = () => {
  return (
    // Set min-h-screen to ensure at least full viewport height, use the specified background image, cover the background with less zoom, and align top
    <section 
      className="relative min-h-screen flex flex-col items-center justify-start pt-6 md:pt-10 lg:pt-16 px-4"
      style={{ 
        backgroundImage: "url('/dereinne-hero-section-bg.jpg')", 
        backgroundSize: '120%', 
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat'
      }}
    >
    
      {/* Optional: Add a semi-transparent overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Main content wrapper */}
      <div className="relative w-full max-w-7xl mx-auto z-10">
        

        {/* Hero Text */}
        <div className="text-center mt-16 md:mt-24 lg:mt-32">
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-light text-white mt-6 leading-snug tracking-tighter">
            We are a social-first advertising agency
          </h2>
          <p className="mt-4 text-lg text-white opacity-90 max-w-3xl mx-auto px-4 font-sans">
            Dereinne uses the power of influencers and content creators to drive desire, sales and loyalty for your products whether on their platform or yours.
          </p>

          {/* Contact Sales Button */}
          <div className="mt-8">
            <a 
              href="#contact" 
              className="inline-block bg-secondary px-6 py-3 text-sm font-medium text-primary-foreground rounded-full border-2 border-transparent transition-all duration-300 hover:bg-secondary/90 hover:border-[#7bba91]/50"
            >
              Contact sales
            </a>
          </div>
        </div>
      </div>
      
      {/* 
      Mobile Phone Image
      <div className="relative z-10 mt-12">
        <img 
          src="/dereinne-phone.png" 
          alt="Dereinne Mobile App Dashboard Screenshot" 
          className="w-full max-w-[600px] h-auto shadow-2xl rounded-[3rem] overflow-hidden" 
        />
      </div>
      */}
      

      
    </section>
  );
};

export default HeroSection;