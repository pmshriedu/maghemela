"use client";

import { motion, AnimatePresence } from "framer-motion";
import { slides } from "./slides";
import { Slide } from "./Slide";
import { SlideController } from "./SlideController";
import { SwipeHandler } from "@/components/SwipeHandler";

interface PresentationViewProps {
  currentSlide: number;
  isPresenting: boolean;
  onSlideChangeAction: (slideIndex: number) => void;
  onTogglePresentationAction: () => void;
}

export default function PresentationView({
  currentSlide,
  isPresenting,
  onSlideChangeAction,
  onTogglePresentationAction,
}: PresentationViewProps) {
  const handleSwipeLeft = () => {
    if (currentSlide < slides.length - 1) {
      onSlideChangeAction(currentSlide + 1);
    }
  };

  const handleSwipeRight = () => {
    if (currentSlide > 0) {
      onSlideChangeAction(currentSlide - 1);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <SwipeHandler
        onSwipeLeft={handleSwipeLeft}
        onSwipeRight={handleSwipeRight}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{
              duration: 0.5,
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          >
            <Slide slide={slides[currentSlide]} isActive={isPresenting} />
          </motion.div>
        </AnimatePresence>
      </SwipeHandler>

      <SlideController
        totalSlides={slides.length}
        currentSlide={currentSlide}
        onSlideChangeAction={onSlideChangeAction}
        isPresenting={isPresenting}
        onTogglePresentationAction={onTogglePresentationAction}
      />
    </div>
  );
}
