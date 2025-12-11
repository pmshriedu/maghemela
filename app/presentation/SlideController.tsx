"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid, X, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SlideControllerProps {
  totalSlides: number;
  currentSlide: number;
  onSlideChangeAction: (slide: number) => void;
  isPresenting: boolean;
  onTogglePresentationAction: () => void;
}

export function SlideController({
  totalSlides,
  currentSlide,
  onSlideChangeAction,
  isPresenting,
  onTogglePresentationAction,
}: SlideControllerProps) {
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      onSlideChangeAction(currentSlide + 1);
    }
  }, [currentSlide, totalSlides, onSlideChangeAction]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      onSlideChangeAction(currentSlide - 1);
    }
  }, [currentSlide, onSlideChangeAction]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isPresenting) return;

      switch (event.key) {
        case "ArrowRight":
        case " ":
          event.preventDefault();
          nextSlide();
          break;
        case "ArrowLeft":
          event.preventDefault();
          prevSlide();
          break;
        case "Escape":
          event.preventDefault();
          onTogglePresentationAction();
          break;
        case "g":
        case "G":
          event.preventDefault();
          setShowThumbnails((prev) => !prev);
          break;
        case "Home":
          event.preventDefault();
          onSlideChangeAction(0);
          break;
        case "End":
          event.preventDefault();
          onSlideChangeAction(totalSlides - 1);
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [
    isPresenting,
    nextSlide,
    prevSlide,
    onTogglePresentationAction,
    onSlideChangeAction,
    totalSlides,
  ]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay || !isPresenting) return;

    const timer = setInterval(() => {
      if (currentSlide < totalSlides - 1) {
        nextSlide();
      } else {
        setIsAutoPlay(false); // Stop at the end
      }
    }, 5000); // 5 seconds per slide

    return () => clearInterval(timer);
  }, [isAutoPlay, isPresenting, currentSlide, totalSlides, nextSlide]);

  if (!isPresenting) return null;

  return (
    <>
      {/* Navigation Controls */}
      <div className="fixed inset-0 z-50 pointer-events-none">
        {/* Left Navigation */}
        <motion.button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-auto"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div
            className={`p-3 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all ${
              currentSlide === 0
                ? "opacity-30 cursor-not-allowed"
                : "opacity-80 hover:opacity-100"
            }`}
          >
            <ChevronLeft size={24} />
          </div>
        </motion.button>

        {/* Right Navigation */}
        <motion.button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-auto"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div
            className={`p-3 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all ${
              currentSlide === totalSlides - 1
                ? "opacity-30 cursor-not-allowed"
                : "opacity-80 hover:opacity-100"
            }`}
          >
            <ChevronRight size={24} />
          </div>
        </motion.button>

        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 pointer-events-auto">
          {/* Auto-play toggle */}
          <motion.button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div
              className={`p-2 rounded-full backdrop-blur-sm text-white transition-all ${
                isAutoPlay
                  ? "bg-orange-500/80 hover:bg-orange-500"
                  : "bg-black/50 hover:bg-black/70"
              }`}
            >
              {isAutoPlay ? <Pause size={20} /> : <Play size={20} />}
            </div>
          </motion.button>

          {/* Thumbnails toggle */}
          <motion.button
            onClick={() => setShowThumbnails(!showThumbnails)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all">
              <Grid size={20} />
            </div>
          </motion.button>

          {/* Exit presentation */}
          <motion.button
            onClick={onTogglePresentationAction}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-all">
              <X size={20} />
            </div>
          </motion.button>
        </div>

        {/* Slide Progress */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div className="bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
            {currentSlide + 1} / {totalSlides}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
          <motion.div
            className="h-full bg-linear-to-r from-orange-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Thumbnails Panel */}
      {showThumbnails && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="max-w-7xl mx-auto p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white">Select Slide</h2>
              <Button
                onClick={() => setShowThumbnails(false)}
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <X size={24} />
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 max-h-[70vh] overflow-y-auto">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <motion.div
                  key={index}
                  className={`relative aspect-video bg-gray-200 rounded-lg cursor-pointer border-2 transition-all ${
                    currentSlide === index
                      ? "border-orange-500 shadow-lg"
                      : "border-transparent hover:border-gray-400"
                  }`}
                  onClick={() => {
                    onSlideChangeAction(index);
                    setShowThumbnails(false);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-sm font-medium">
                    Slide {index + 1}
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {index + 1}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 text-center text-white/70 text-sm">
              Use arrow keys to navigate • Press G to toggle thumbnails • ESC to
              exit
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
