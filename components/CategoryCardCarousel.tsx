import { motion } from "framer-motion";
import { ShoppingCart, Zap, Car, Plane } from 'lucide-react';
import { useState } from "react";

interface CategoryCardProps {
  title: string;
  items: string[];
  color: string;
  icon: any;
}

const CategoryCard = ({ title, items, color, icon }: CategoryCardProps) => {
  const iconMap: Record<string, any> = {
    'Retail & Consumer': ShoppingCart,
    'Technology & Finance': Zap,
    'Mobility & Health': Car,
    'Travel & Leisure': Plane,
  };
  const IconComponent = iconMap[title] || icon;

  return (
    <div
      className="rounded-2xl shadow-xl border border-slate-100 overflow-hidden h-[350px] flex flex-col"
      style={{ 
        backgroundColor: color,
      }}
    >
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-2 text-center">{title}</h3>
        <div className="text-sm text-white space-y-3 flex-grow flex flex-col justify-center">
          {items.map((item, idx) => (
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
};

interface CategoryCardCarouselProps {
  cards: Array<{
    title: string;
    items: string[];
    color: string;
    icon: any;
  }>;
}

const CategoryCardCarousel = ({ cards }: CategoryCardCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to handle infinite carousel swipe
  const onPanEnd = (event: any, info: any) => {
    const threshold = 100; // Minimum distance to trigger a slide change
    
    if (info.offset.x > threshold) {
      // Swiped right, go to previous slide
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? cards.length - 1 : prevIndex - 1
      );
    } else if (info.offset.x < -threshold) {
      // Swiped left, go to next slide
      setCurrentIndex((prevIndex) => 
        prevIndex === cards.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  return (
    <div className="relative w-full overflow-hidden">
      <motion.div
        className="flex w-full"
        drag="x"
        dragElastic={0.1}
        onDragEnd={onPanEnd}
        initial={false}
        animate={{ x: -currentIndex * 100 + "%" }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
      >
        {cards.map((card, index) => (
          <div key={index} className="flex-shrink-0 w-full px-4">
            <CategoryCard
              title={card.title}
              items={card.items}
              color={card.color}
              icon={card.icon}
            />
          </div>
        ))}
      </motion.div>
      <div className="flex justify-center mt-4 space-x-2">
        {cards.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full ${
              currentIndex === index ? "bg-black" : "bg-gray-300"
            }`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryCardCarousel;