"use client";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import TestimonialCard from "./TestimonialCard";

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "ADmyBRAND AI Suite increased our campaign ROI by 340% in just 3 months. The AI insights are incredibly accurate and have transformed our advertising strategy completely.",
    author: "Sarah Chen",
    role: "Marketing Director at GrowthTech",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The automated creative generation saves us 20+ hours per week. Our AI-optimized ads consistently outperform our manually created campaigns by 150%.",
    author: "Marcus Rodriguez",
    role: "Head of Performance Marketing at ScaleUp",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "From audience targeting to budget optimization, ADmyBRAND AI does it all. Our CPA decreased by 60% while conversion rates doubled.",
    author: "Emily Zhang",
    role: "Growth Lead at E-commerce Plus",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "The brand consistency engine ensures all our campaigns maintain perfect alignment. It's like having a brand guardian that never sleeps.",
    author: "David Kim",
    role: "CMO at BrandFirst",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "The predictive analytics helped us identify high-value audiences we never knew existed. Our customer acquisition cost dropped by 45% in two quarters.",
    author: "Jessica Park",
    role: "VP of Marketing at DataDriven Inc",
    avatar: "https://randomuser.me/api/portraits/women/72.jpg",
    rating: 5,
  },
];

const CARD_OFFSET = 12;
const SCALE_FACTOR = 0.05;

const StackedTestimonials = () => {
  const [cards, setCards] = useState(testimonials);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // Move card from specified index to end of array
  const moveToEnd = (fromIndex: number) => {
    setCards((prevCards) => {
      const newCards = [...prevCards];
      const [movedCard] = newCards.splice(fromIndex, 1);
      newCards.push(movedCard);
      return newCards;
    });
  };

  // Auto-advance functionality
  useEffect(() => {
    if (!autoAdvance) return;

    const interval = setInterval(() => {
      moveToEnd(0);
    }, 2000);

    return () => clearInterval(interval);
  }, [autoAdvance, cards]);

  // Pause auto-advance on hover
  const handleMouseEnter = () => setAutoAdvance(false);
  const handleMouseLeave = () => setAutoAdvance(true);

  return (
    <div
      className="relative h-[400px] w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-full h-full">
        {cards.map((testimonial, index) => {
          const canDrag = index === 0;
          // Dynamic z-index: front card gets highest value, decreasing for cards behind
          const zIndex = 30 - index;

          return (
            <motion.div
              key={`${testimonial.id}-${index}`}
              className="absolute inset-0 rounded-3xl glass p-10 border"
              style={{
                cursor: canDrag ? "grab" : "auto",
                zIndex,
              }}
              animate={{
                top: index * -CARD_OFFSET,
                scale: 1 - index * SCALE_FACTOR,
                opacity: 1 - index * 0.2,
              }}
              drag={canDrag ? "y" : false}
              dragConstraints={{
                top: 0,
                bottom: 0,
              }}
              dragElastic={0.2}
              whileDrag={{
                cursor: "grabbing",
                scale: 1.05,
                zIndex: 30, // Higher than any normal card
              }}
              onDragEnd={(_, info) => {
                // Automatically move any dragged card to the back
                if (
                  canDrag &&
                  (Math.abs(info.offset.y) > 10 ||
                    Math.abs(info.velocity.y) > 50)
                ) {
                  moveToEnd(index);
                }
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            >
              <TestimonialCard
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                avatar={testimonial.avatar}
                rating={testimonial.rating}
                isDraggable={canDrag}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Progress indicators */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        {testimonials.map((testimonial) => {
          const isActive = cards[0].id === testimonial.id;
          return (
            <motion.button
              key={testimonial.id}
              className={`w-2 h-2 rounded-full transition-colors ${
                isActive ? "bg-white" : "bg-white/30"
              }`}
              onClick={() => {
                // Find the current position of this testimonial
                const currentIndex = cards.findIndex(
                  (card) => card.id === testimonial.id
                );
                if (currentIndex > 0) {
                  // Move all cards before this one to the end
                  setCards((prevCards) => {
                    const newCards = [...prevCards];
                    const movedCards = newCards.splice(0, currentIndex);
                    return [...newCards, ...movedCards];
                  });
                }
              }}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default StackedTestimonials;
