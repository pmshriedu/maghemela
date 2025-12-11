"use client";

import { motion } from "framer-motion";
import { SlideData } from "./slides";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import confetti from "canvas-confetti";
import { useEffect } from "react";

interface SlideProps {
  slide: SlideData;
  isActive: boolean;
}

export function Slide({ slide, isActive }: SlideProps) {
  useEffect(() => {
    if (isActive && slide.confetti) {
      const timer = setTimeout(() => {
        confetti({
          particleCount: 400,
          spread: 120,
          origin: { y: 0.6 },
          colors: [
            "#ff6b35",
            "#f7931e",
            "#ffd23f",
            "#06ffa5",
            "#1fb3d3",
            "#5d5fef",
          ],
        });

        // Additional confetti burst
        setTimeout(() => {
          confetti({
            particleCount: 300,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: ["#ff6b35", "#f7931e", "#ffd23f"],
          });
          confetti({
            particleCount: 300,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: ["#06ffa5", "#1fb3d3", "#5d5fef"],
          });
        }, 200);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isActive, slide.confetti]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const renderContent = () => {
    switch (slide.type) {
      case "hero":
        return (
          <div className="relative h-screen flex items-center justify-center overflow-hidden">
            {slide.bgImage && (
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.bgImage})` }}
              />
            )}
            {slide.overlay && (
              <div className="absolute inset-0 bg-linear-to-br from-amber-600/80 via-orange-600/70 to-red-800/80" />
            )}

            {/* Animated floating shapes */}
            <motion.div
              className="absolute top-20 left-10 w-32 h-32 bg-yellow-300/20 rounded-full blur-xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute top-40 right-20 w-24 h-24 bg-blue-300/20 rounded-full blur-xl"
              animate={{
                x: [0, -80, 0],
                y: [0, 60, 0],
                scale: [1, 0.8, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-20 left-1/3 w-40 h-40 bg-pink-300/20 rounded-full blur-xl"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.h1
                className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 font-playfair leading-tight"
                variants={itemVariants}
              >
                {slide.title}
              </motion.h1>
              {slide.subtitle && (
                <motion.p
                  className="text-xl md:text-2xl lg:text-4xl mb-8 font-light"
                  variants={itemVariants}
                >
                  {slide.subtitle}
                </motion.p>
              )}
              {slide.content?.bullets && (
                <motion.div className="space-y-4" variants={itemVariants}>
                  {slide.content.bullets.map((bullet, index) => (
                    <p key={index} className="text-lg md:text-xl lg:text-2xl">
                      {bullet}
                    </p>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        );

      case "gallery":
        return (
          <div className="h-screen bg-linear-to-br from-slate-50 to-blue-50 flex flex-col overflow-hidden">
            <motion.div
              className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-8" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="h-[calc(100vh-200px)] overflow-hidden relative">
                {/* Moving gallery container - 2 rows */}
                <div className="flex flex-col gap-4 h-full">
                  {/* First row */}
                  <motion.div
                    className="flex gap-4 h-1/2"
                    animate={{
                      x: [0, -((slide.content?.images?.length || 0) / 2) * 280],
                    }}
                    transition={{
                      duration: ((slide.content?.images?.length || 0) / 2) * 4,
                      repeat: Infinity,
                      ease: "linear",
                      repeatType: "loop",
                    }}
                  >
                    {/* First row images - duplicate for seamless loop */}
                    {[
                      ...(slide.content?.images?.slice(
                        0,
                        Math.ceil((slide.content?.images?.length || 0) / 2)
                      ) || []),
                      ...(slide.content?.images?.slice(
                        0,
                        Math.ceil((slide.content?.images?.length || 0) / 2)
                      ) || []),
                    ].map((image, index) => (
                      <motion.div
                        key={`row1-${index}`}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        className="min-w-[260px] h-full shrink-0 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div
                          className="w-full h-full bg-linear-to-br from-gray-100 to-gray-200 bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${image.src})`,
                          }}
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Second row - moving in opposite direction */}
                  <motion.div
                    className="flex gap-4 h-1/2"
                    animate={{
                      x: [-((slide.content?.images?.length || 0) / 2) * 280, 0],
                    }}
                    transition={{
                      duration: ((slide.content?.images?.length || 0) / 2) * 4,
                      repeat: Infinity,
                      ease: "linear",
                      repeatType: "loop",
                    }}
                  >
                    {/* Second row images - duplicate for seamless loop */}
                    {[
                      ...(slide.content?.images?.slice(
                        Math.ceil((slide.content?.images?.length || 0) / 2)
                      ) || []),
                      ...(slide.content?.images?.slice(
                        Math.ceil((slide.content?.images?.length || 0) / 2)
                      ) || []),
                    ].map((image, index) => (
                      <motion.div
                        key={`row2-${index}`}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        className="min-w-[260px] h-full shrink-0 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div
                          className="w-full h-full bg-linear-to-br from-gray-100 to-gray-200 bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${image.src})`,
                          }}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>

                {/* Fade effect on edges */}
                <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-slate-50 to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-blue-50 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        );

      case "logo-showcase":
        return (
          <div className="h-screen bg-linear-to-br from-orange-50 to-pink-50 flex items-center justify-center">
            <motion.div
              className="text-center px-6 max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 font-playfair"
                variants={itemVariants}
              >
                {slide.title}
              </motion.h1>
              {slide.subtitle && (
                <motion.p
                  className="text-xl md:text-2xl text-gray-600 mb-12"
                  variants={itemVariants}
                >
                  {slide.subtitle}
                </motion.p>
              )}
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl"
              >
                <div className="w-64 h-64 mx-auto bg-gradient-to-br from-orange-200 to-pink-200 rounded-full flex items-center justify-center text-orange-600 text-2xl font-bold border-4 border-orange-300">
                  FESTIVAL
                  <br />
                  LOGO
                </div>
              </motion.div>
            </motion.div>
          </div>
        );

      case "youtube":
        return (
          <div className="h-screen bg-linear-to-br from-red-50 to-purple-50 flex flex-col overflow-hidden">
            <motion.div
              className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-8" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin scrollbar-thumb-red-400 scrollbar-track-red-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
                  {slide.content?.youtubeLinks?.map((video, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                      onClick={() => window.open(video.url, "_blank")}
                    >
                      <div className="aspect-video relative overflow-hidden">
                        {video.thumbnail ? (
                          <>
                            <div
                              className="w-full h-full bg-cover bg-center bg-no-repeat"
                              style={{
                                backgroundImage: `url(${video.thumbnail})`,
                              }}
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                              <motion.div
                                className="bg-red-600/90 rounded-full p-3"
                                whileHover={{ scale: 1.2 }}
                              >
                                <div className="text-white text-3xl">▶️</div>
                              </motion.div>
                            </div>
                          </>
                        ) : (
                          <div className="bg-linear-to-br from-red-100 to-red-200 flex items-center justify-center text-red-600 relative h-full">
                            <div className="text-center">
                              <motion.div
                                className="text-5xl mb-2"
                                whileHover={{ scale: 1.2 }}
                              >
                                ▶️
                              </motion.div>
                              <div className="text-sm font-medium">
                                Watch Video
                              </div>
                            </div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                          {video.title}
                        </h3>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        );

      case "influencers":
        return (
          <div className="h-screen bg-linear-to-br from-purple-50 to-pink-50 flex flex-col overflow-hidden">
            <motion.div
              className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-8" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-purple-100">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pb-8">
                  {slide.content?.influencers?.map((influencer, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg">
                        {influencer.name.charAt(0)}
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 mb-1">
                        {influencer.name}
                      </h3>
                      <p className="text-xs text-purple-600 font-semibold">
                        {influencer.followers}
                      </p>
                      <p className="text-xs text-gray-500">
                        {influencer.platform}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        );

      case "icon-grid":
        return (
          <div className="h-screen bg-linear-to-br from-slate-50 to-blue-50 flex flex-col overflow-hidden">
            <motion.div
              className="flex-1 max-w-7xl mx-auto px-6 py-8"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-8" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="h-[calc(100vh-200px)] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-blue-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8">
                  {(slide.content?.cards || slide.content?.dimensions)?.map(
                    (item, index) => (
                      <motion.div
                        key={index}
                        variants={itemVariants}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div className="text-4xl mb-4 text-center">
                          {item.icon}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 text-center">
                          {item.description}
                        </p>
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        );

      case "timeline":
        return (
          <div className="h-screen bg-linear-to-br from-indigo-50 to-purple-50 flex items-center py-8 overflow-hidden">
            <motion.div
              className="max-w-6xl mx-auto px-6 w-full"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div
                className="text-center mb-8 md:mb-12"
                variants={itemVariants}
              >
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100">
                <div className="space-y-6 md:space-y-8 pb-8">
                  {slide.content?.timeline?.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="flex flex-col md:flex-row items-center md:items-center space-y-4 md:space-y-0 md:space-x-8"
                    >
                      <div className="shrink-0 order-1 md:order-none">
                        <div className="w-20 h-20 md:w-24 md:h-24 bg-linear-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-lg shadow-lg">
                          <div className="text-center leading-tight">
                            {item.year.split(" ").map((word, i) => (
                              <div key={i} className="block">
                                {word}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-lg p-4 md:p-6 shadow-lg w-full order-2 md:order-none">
                        <p className="text-base md:text-lg text-gray-800 text-center md:text-left">
                          {item.event}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        );

      case "two-column":
        return (
          <div className="h-screen bg-linear-to-br from-green-50 to-teal-50 flex items-center py-8 overflow-hidden">
            <motion.div
              className="max-w-6xl mx-auto px-6"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-12" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-600">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div variants={itemVariants}>
                  <Card className="h-full bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-2xl text-center">
                        Partnerships
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {slide.content?.columns?.left.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-center space-x-3"
                          >
                            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="h-full bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-2xl text-center">
                        Tour Packages
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {slide.content?.columns?.right.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-center space-x-3"
                          >
                            <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </div>
        );

      case "budget":
        return (
          <div className="h-screen bg-linear-to-br from-purple-50 to-pink-50 flex items-center py-8 overflow-hidden">
            <motion.div
              className="max-w-6xl mx-auto px-6"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.div className="text-center mb-12" variants={itemVariants}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-playfair">
                  {slide.title}
                </h1>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {slide.content?.budget?.map((item, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg"
                  >
                    <div className="text-center mb-4">
                      <div
                        className={`w-16 h-16 ${item.color} rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl`}
                      >
                        {item.percentage}%
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {item.category}
                      </h3>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <motion.div
                        className={`h-3 rounded-full ${item.color}`}
                        initial={{ width: 0 }}
                        animate={
                          isActive
                            ? { width: `${item.percentage}%` }
                            : { width: 0 }
                        }
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        );

      case "full-bg":
        return (
          <div className="relative h-screen flex items-center justify-center overflow-hidden">
            {slide.bgImage && (
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.bgImage})` }}
              />
            )}
            {slide.overlay && <div className="absolute inset-0 bg-black/60" />}
            <motion.div
              className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate={isActive ? "visible" : "hidden"}
            >
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 font-playfair"
                variants={itemVariants}
              >
                {slide.title}
              </motion.h1>
              {slide.subtitle && (
                <motion.p
                  className="text-xl md:text-2xl mb-8"
                  variants={itemVariants}
                >
                  {slide.subtitle}
                </motion.p>
              )}

              {slide.content?.zones && (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12"
                  variants={itemVariants}
                >
                  {slide.content.zones.map((zone, index) => (
                    <div
                      key={index}
                      className="bg-white/20 backdrop-blur-sm rounded-lg p-4"
                    >
                      <h3 className="font-bold text-lg">{zone.name}</h3>
                      <p className="text-sm opacity-90">{zone.description}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {slide.content?.bullets && (
                <motion.div className="space-y-4 mt-12" variants={itemVariants}>
                  {slide.content.bullets.map((bullet, index) => (
                    <p key={index} className="text-lg">
                      {bullet}
                    </p>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        );

      default:
        return null;
    }
  };

  return renderContent();
}
