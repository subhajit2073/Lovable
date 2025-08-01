"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Project {
  title: string
  description: string
  image: string
  tags: string[]
}

interface SmoothCarouselProps {
  projects: Project[]
}

export function SmoothCarousel({ projects }: SmoothCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const slideRef = useRef<HTMLDivElement>(null)
  const totalProjects = projects.length
  const visibleProjects = 2 // Number of projects visible at once on desktop

  // Clone projects for seamless looping
  const clonedProjects = [...projects, ...projects]

  // Handle auto-play
  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay()
    } else {
      stopAutoPlay()
    }

    return () => stopAutoPlay()
  }, [isAutoPlaying, currentIndex])

  // Handle the seamless loop transition
  useEffect(() => {
    if (currentIndex >= totalProjects) {
      // If we've gone past the end, wait for transition to complete then jump to start
      const timer = setTimeout(() => {
        if (slideRef.current) {
          slideRef.current.style.transition = "none"
          setCurrentIndex(currentIndex - totalProjects)

          // Force reflow to apply the change immediately
          slideRef.current.offsetHeight

          // Restore transition
          setTimeout(() => {
            if (slideRef.current) {
              slideRef.current.style.transition = "transform 500ms ease-in-out"
            }
          }, 10)
        }
      }, 500) // Match this to the CSS transition duration

      return () => clearTimeout(timer)
    }
  }, [currentIndex, totalProjects])

  const startAutoPlay = () => {
    stopAutoPlay() // Clear any existing interval
    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => prev + 1)
    }, 5000) // 5 seconds between slides
  }

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current)
      autoPlayRef.current = null
    }
  }

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1)
  }

  const prevSlide = () => {
    if (currentIndex === 0) {
      // If at the beginning, jump to the end of the first set
      if (slideRef.current) {
        slideRef.current.style.transition = "none"
        setCurrentIndex(totalProjects - 1)

        // Force reflow
        slideRef.current.offsetHeight

        // Restore transition
        setTimeout(() => {
          if (slideRef.current) {
            slideRef.current.style.transition = "transform 500ms ease-in-out"
          }
        }, 10)
      }
    } else {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  return (
    <div
      className="relative w-full overflow-hidden py-8"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
        aria-label="Previous project"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
        aria-label="Next project"
      >
        <ChevronRight size={24} />
      </button>

      {/* Carousel Track */}
      <div
        ref={slideRef}
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * (100 / visibleProjects)}%)` }}
      >
        {clonedProjects.map((project, index) => (
          <div key={index} className="w-full md:w-1/2 flex-shrink-0 px-4">
            <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300 group h-full">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                  unoptimized={project.image.startsWith("https://storage.googleapis.com/")}
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="mb-6 text-gray-300">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="bg-zinc-800 text-cyan-400 px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link href="/our-work">
                  <Button className="bg-zinc-800 hover:bg-zinc-700 text-cyan-400 border border-cyan-400 rounded-full">
                    View Case Study
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex % totalProjects ? "bg-cyan-400 w-4" : "bg-zinc-600"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

