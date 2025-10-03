import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CategoryCardCarousel from "./CategoryCardCarousel";
import { ShoppingCart, Zap, Car, Plane } from 'lucide-react';

const CategoryAgnosticSection = () => {
  const sectionRef = useRef(null);
  const [currentIndex] = useState(0); // Removed autoplay, so we don't need to update this state
  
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
      icon: ShoppingCart,
    },
    {
      title: "Technology & Finance",
      items: ["Technology & Electronics", "Financial Services"],
      color: "#0EA5A4",
      icon: Zap,
    },
    {
      title: "Mobility & Health",
      items: ["Automotive & Mobility", "Fitness and health"],
      color: "#064E3B",
      icon: Car,
    },
    {
      title: "Travel & Leisure",
      items: ["Travel & hospitality", "Entertainment & Media"],
      color: "#7C3AED",
      icon: Plane,
    },
  ];

  return (
    <section ref={sectionRef} className="polka-dot-bg  flex items-center py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary">
          We are category-agnostic
        </h2>
        <p className="text-xl text-center mb-8 text-muted-foreground">Industries we serve:</p>

        {/* Mobile Carousel - Only show on mobile screens */}
        <div className="md:hidden max-w-2xl mx-auto">
          <CategoryCardCarousel 
            cards={cards} 
          />
        </div>

        {/* Desktop Grid - Only show on medium and larger screens */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl shadow-xl border border-slate-100 overflow-hidden cursor-pointer h-80 flex flex-col"
                style={{ 
                  backgroundColor: card.color,
                }}
              >
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-lg font-semibold text-white mb-2 text-center">{card.title}</h3>
                  <div className="text-sm text-white space-y-3 flex-grow flex flex-col justify-center">
                    {card.items.map((item, idx) => (
                      <div key={idx} className="flex items-start">
                        <div className="mr-3 mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-left">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center pb-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-white/30"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryAgnosticSection;