import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ReactNode, useState } from "react";

interface ServiceCardProps {
  title: string;
  body: string;
  cta: string;
  icon: ReactNode;
  index: number;
}

const ServiceCard = ({ title, body, cta, icon, index }: ServiceCardProps) => {
  const isHighlighted = index === 1;
  
  return (
    <Card
      className={`flex flex-col h-full rounded-2xl transition-shadow duration-300 overflow-hidden ${
        isHighlighted
          ? "bg-[#d4f03a] text-black shadow-2xl"
          : "bg-white shadow-md hover:shadow-lg"
      }`}
    >
      <div className="p-6 flex flex-col flex-grow">
        <CardHeader className="p-0 pb-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-10 h-10 rounded-md flex items-center justify-center ${
                isHighlighted ? "bg-white/95" : "bg-gray-100"
              }`}
            >
              {icon}
            </div>
            <CardTitle className="text-lg font-bold text-gray-900">
              {title}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0 flex-grow mt-4">
          <p className="text-gray-700">{body}</p>
        </CardContent>
        <CardFooter className="p-0 pt-6">
          <Button
            className={`${
              isHighlighted
                ? "bg-black text-yellow-300 hover:opacity-95"
                : "bg-yellow-50 text-black border border-yellow-200 hover:bg-yellow-100"
            } w-full`}
            onClick={(e) => {
              e.preventDefault();
              (window as any).zforms_open_window('https://forms.zohopublic.com/meetdere1/form/DereinneWebsiteForm/formperma/YDDNDdCX0IwAhNthztw0MID4axLJB9Dl6BpRXPmYluQ', 648, 700);
            }}
          >
            {cta}
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

interface ServiceCardCarouselProps {
  services: Array<{
    title: string;
    body: string;
    cta: string;
    icon: ReactNode;
  }>;
}

const ServiceCardCarousel = ({ services }: ServiceCardCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Function to handle swipe/drag end
  const onPanEnd = (event: any, info: any) => {
    const threshold = 100; // Minimum distance to trigger a slide change
    
    if (info.offset.x > threshold) {
      // Swiped right, go to previous slide
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? services.length - 1 : prevIndex - 1
      );
    } else if (info.offset.x < -threshold) {
      // Swiped left, go to next slide
      setCurrentIndex((prevIndex) => 
        prevIndex === services.length - 1 ? 0 : prevIndex + 1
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
        {services.map((service, index) => {
          const IconComponent = service.icon;
          return (
            <div key={index} className="flex-shrink-0 w-full px-4">
              <ServiceCard
                title={service.title}
                body={service.body}
                cta={service.cta}
                icon={<IconComponent className={`w-5 h-5 ${index === 1 ? 'text-gray-900' : 'text-gray-500'}`} />}
                index={index}
              />
            </div>
          );
        })}
      </motion.div>
      <div className="flex justify-center mt-4 space-x-2">
        {services.map((_, index) => (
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

export default ServiceCardCarousel;