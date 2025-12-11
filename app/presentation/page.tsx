"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { slides } from "./slides";
import { Slide } from "./Slide";
import { SlideController } from "./SlideController";
import { SwipeHandler } from "@/components/SwipeHandler";

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(true);

  const handleSlideChangeAction = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
  };

  const togglePresentationAction = () => {
    setIsPresenting(!isPresenting);
  };

  const handleSwipeLeft = () => {
    if (currentSlide < slides.length - 1) {
      handleSlideChangeAction(currentSlide + 1);
    }
  };

  const handleSwipeRight = () => {
    if (currentSlide > 0) {
      handleSlideChangeAction(currentSlide - 1);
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
        onSlideChangeAction={handleSlideChangeAction}
        isPresenting={isPresenting}
        onTogglePresentationAction={togglePresentationAction}
      />
    </div>
  );
}
