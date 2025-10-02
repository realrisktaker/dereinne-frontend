import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const CategoryAgnosticSection = () => {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayRef = useRef(null);
  
  const cards = [
    {
      title: "Retail & Consumer",
      items: [
        "Food and beverages",
        "FMCG (Fast-Moving Consumer Goods)",
        "Fashion & Beauty",
        "E-commerce & retail",
      ],
      color: "#F97316",
    },
    {
      title: "Technology & Finance",
      items: ["Technology & Electronics", "Financial Services"],
      color: "#0EA5A4",
    },
    {
      title: "Mobility & Health",
      items: ["Automotive & Mobility", "Fitness and health"],
      color: "#064E3B",
    },
    {
      title: "Travel & Leisure",
      items: ["Travel & hospitality", "Entertainment & Media"],
      color: "#7C3AED",
    },
  ];

  const nextCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + cards.length) % cards.length);
  };

  // Handle card slide animation with GSAP
  useGSAP(
    () => {
      if (carouselRef.current) {
        // Set initial state for all cards
        gsap.set(carouselRef.current.children, { x: '100%', opacity: 0 });
        
        // Show current card (first card on initial load)
        gsap.set(carouselRef.current.children[0], { x: 0, opacity: 1 });
        
        // Set up scroll-triggered animations
        cards.forEach((_, index) => {
          ScrollTrigger.create({
            trigger: carouselRef.current.children[index],
            start: "top 80%",
            onEnter: () => {
              if (index !== currentIndex) {
                gsap.to(carouselRef.current.children[currentIndex], {
                  x: '-100%',
                  opacity: 0,
                  duration: 0.6,
                  ease: "power2.inOut",
                  onComplete: () => {
                    setCurrentIndex(index);
                    gsap.set(carouselRef.current.children[index], { x: '100%', opacity: 0 });
                    gsap.to(carouselRef.current.children[index], {
                      x: 0,
                      opacity: 1,
                      duration: 0.6,
                      ease: "power2.inOut"
                    });
                  }
                });
              }
            },
            onEnterBack: () => {
              if (index !== currentIndex) {
                gsap.to(carouselRef.current.children[currentIndex], {
                  x: '100%',
                  opacity: 0,
                  duration: 0.6,
                  ease: "power2.inOut",
                  onComplete: () => {
                    setCurrentIndex(index);
                    gsap.set(carouselRef.current.children[index], { x: '-100%', opacity: 0 });
                    gsap.to(carouselRef.current.children[index], {
                      x: 0,
                      opacity: 1,
                      duration: 0.6,
                      ease: "power2.inOut"
                    });
                  }
                });
              }
            }
          });
        });
      }
    },
    { scope: sectionRef }
  );

  // Auto-play functionality
  useEffect(() => {
    const startAutoPlay = () => {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % cards.length);
      }, 5000); // Change slide every 5 seconds
    };

    const stopAutoPlay = () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    };

    // Start auto-play after a brief delay to ensure initial render is complete
    const timer = setTimeout(startAutoPlay, 100);

    // Pause when hovering over the carousel
    const carouselElement = carouselRef.current;
    if (carouselElement) {
      carouselElement.addEventListener('mouseenter', stopAutoPlay);
      carouselElement.addEventListener('mouseleave', startAutoPlay);
    }

    return () => {
      clearTimeout(timer);
      stopAutoPlay();
      if (carouselElement) {
        carouselElement.removeEventListener('mouseenter', stopAutoPlay);
        carouselElement.removeEventListener('mouseleave', startAutoPlay);
      }
    };
  }, [cards.length]);

  return (
    <section ref={sectionRef} className="bg-secondary/5 min-h-screen polka-dot-bg flex items-center py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary">
          We are category-agnostic
        </h2>
        <p className="text-xl text-center mb-8 text-muted-foreground">Industries we serve:</p>

        <div className="relative max-w-2xl mx-auto h-[350px]">
          <div ref={carouselRef} className="h-full">
            {cards.map((card, index) => (
              <div
                key={card.title}
                className={`absolute inset-0 rounded-2xl shadow-lg border border-slate-100 bg-white overflow-hidden cursor-pointer ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
                style={{ 
                  transform: index === currentIndex ? 'translateX(0%)' : 'translateX(100%)',
                  opacity: index === currentIndex ? 1 : 0,
                  transition: 'transform 0.6s ease-in-out, opacity 0.6s ease-in-out',
                  display: 'block'
                }}
                onClick={() => setCurrentIndex(index)}
              >
                <div className="h-10" style={{ background: card.color }} />
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 text-primary">{card.title}</h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                    {card.items.map((it, idx) => (
                      <li key={idx}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation controls */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-4">
            <button 
              onClick={prevCard}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
              aria-label="Previous card"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            
            <div className="flex gap-2">
              {cards.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full ${
                    idx === currentIndex ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to card ${idx + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextCard}
              className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
              aria-label="Next card"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryAgnosticSection;