"use client"

import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { type MutableRefObject, useState, useEffect } from "react"
import type { Swiper as SwiperType } from "swiper"

interface SliderArrowsProps {
  swiperRef: MutableRefObject<SwiperType | null>
  className?: string
  variant?: "default" | "minimal" | "gradient" | "glass"
  size?: "sm" | "md" | "lg"
  position?: "center" | "bottom" | "top"
  slideBy?: "single" | "group"
}

export default function SliderArrows({
  swiperRef,
  className,
  variant = "default",
  size = "md",
  position = "center",
  slideBy = "single",
}: SliderArrowsProps) {
  const [canSlidePrev, setCanSlidePrev] = useState(false)
  const [canSlideNext, setCanSlideNext] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slidesPerView, setSlidesPerView] = useState(1)

  useEffect(() => {
    const swiper = swiperRef.current
    if (!swiper) return

    const updateNavigation = () => {
      setCanSlidePrev(!swiper.isBeginning)
      setCanSlideNext(!swiper.isEnd)
      setCurrentSlide(swiper.activeIndex)
      setSlidesPerView((swiper.params.slidesPerView as number) || 1)
    }

    updateNavigation()

    swiper.on("slideChange", updateNavigation)
    swiper.on("reachBeginning", () => setCanSlidePrev(false))
    swiper.on("reachEnd", () => setCanSlideNext(false))
    swiper.on("fromEdge", updateNavigation)

    return () => {
      swiper.off("slideChange", updateNavigation)
      swiper.off("reachBeginning")
      swiper.off("reachEnd")
      swiper.off("fromEdge")
    }
  }, [swiperRef])

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }

  const getVariantClasses = (disabled: boolean) => {
    const baseClasses = "relative overflow-hidden transition-all duration-300 ease-out"

    switch (variant) {
      case "minimal":
        return cn(
          baseClasses,
          "bg-white/80 backdrop-blur-sm border border-gray-200/50",
          disabled
            ? "text-gray-300 cursor-not-allowed opacity-50"
            : "text-gray-700 hover:text-gray-900 hover:bg-white hover:border-gray-300 hover:shadow-lg",
        )

      case "gradient":
        return cn(
          baseClasses,
          disabled
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 hover:shadow-xl",
        )

      case "glass":
        return cn(
          baseClasses,
          "bg-white/10 backdrop-blur-md border border-white/20",
          disabled
            ? "text-white/40 cursor-not-allowed"
            : "text-white hover:bg-white/20 hover:border-white/30 hover:shadow-2xl",
        )

      default:
        return cn(
          baseClasses,
          "bg-white border border-gray-200 shadow-md",
          disabled
            ? "text-gray-300 cursor-not-allowed opacity-50"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 hover:border-gray-300 hover:shadow-xl",
        )
    }
  }

  const positionClasses = {
    center: "flex items-center justify-center space-x-3",
    bottom: "flex items-end justify-center space-x-3",
    top: "flex items-start justify-center space-x-3",
  }

  const handlePrevClick = () => {
    if (canSlidePrev && swiperRef.current) {
      if (slideBy === "group") {
        const targetSlide = Math.max(0, currentSlide - slidesPerView)
        swiperRef.current.slideTo(targetSlide)
      } else {
        swiperRef.current.slidePrev()
      }
    }
  }

  const handleNextClick = () => {
    if (canSlideNext && swiperRef.current) {
      if (slideBy === "group") {
        const totalSlides = swiperRef.current.slides.length
        const targetSlide = Math.min(totalSlides - slidesPerView, currentSlide + slidesPerView)
        swiperRef.current.slideTo(targetSlide)
      } else {
        swiperRef.current.slideNext()
      }
    }
  }

  return (
    <motion.div
      className={cn(positionClasses[position], className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Previous Button */}
      <motion.button
        onClick={handlePrevClick}
        disabled={!canSlidePrev}
        className={cn(
          sizeClasses[size],
          "rounded-full flex items-center justify-center group",
          getVariantClasses(!canSlidePrev),
        )}
        whileHover={canSlidePrev ? { scale: 1.05 } : {}}
        whileTap={canSlidePrev ? { scale: 0.95 } : {}}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Ripple effect */}
        <AnimatePresence>
          {canSlidePrev && (
            <motion.div
              className="absolute inset-0 bg-current opacity-10 rounded-full"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </AnimatePresence>

        <motion.div
          animate={canSlidePrev ? { x: 0 } : { x: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <ChevronLeft className={iconSizes[size]} />
        </motion.div>

        {/* Shine effect for gradient variant */}
        {variant === "gradient" && canSlidePrev && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 3,
            }}
          />
        )}
      </motion.button>

      {/* Next Button */}
      <motion.button
        onClick={handleNextClick}
        disabled={!canSlideNext}
        className={cn(
          sizeClasses[size],
          "rounded-full flex items-center justify-center group",
          getVariantClasses(!canSlideNext),
        )}
        whileHover={canSlideNext ? { scale: 1.05 } : {}}
        whileTap={canSlideNext ? { scale: 0.95 } : {}}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Ripple effect */}
        <AnimatePresence>
          {canSlideNext && (
            <motion.div
              className="absolute inset-0 bg-current opacity-10 rounded-full"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </AnimatePresence>

        <motion.div
          animate={canSlideNext ? { x: 0 } : { x: -1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <ChevronRight className={iconSizes[size]} />
        </motion.div>

        {/* Shine effect for gradient variant */}
        {variant === "gradient" && canSlideNext && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 3,
            }}
          />
        )}
      </motion.button>
    </motion.div>
  )
}
