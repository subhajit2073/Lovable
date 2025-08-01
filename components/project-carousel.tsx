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

interface ProjectCarouselProps {
  projects: Project[]
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const transitionRef = useRef<NodeJS.Timeout | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Create a continuous array of projects for infinite scrolling
  // We duplicate the projects to create a seamless loop
  const displayProjects = [...projects, ...projects]

  // Handle auto-play
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide()
      }, 5000) // 5 seconds between slides
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current)
      }
      if (transitionRef.current) {
        clearTimeout(transitionRef.current)
      }
    }
  }, [isAutoPlaying])

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  const nextSlide = () => {
    setActiveIndex((prevIndex) => {
      const nextIndex = prevIndex + 1

      // If we've reached the end of the first set, reset to the beginning
      // but do it after the transition to make it seamless
      if (nextIndex >= projects.length) {
        // Schedule a reset to the beginning of the duplicated set
        transitionRef.current = setTimeout(() => {
          if (carouselRef.current) {
            carouselRef.current.style.transition = "none"
            setActiveIndex(nextIndex % projects.length)
            // Force reflow
            carouselRef.current.offsetHeight
            // Restore transition
            setTimeout(() => {
              if (carouselRef.current) {
                carouselRef.current.style.transition = "transform 500ms ease-in-out"
              }
            }, 50)
          }
        }, 500) // Match this to the CSS transition duration
      }

      return nextIndex
    })
  }

  const prevSlide = () => {
    setActiveIndex((prevIndex) => {
      const nextIndex = prevIndex - 1

      // If we've gone before the beginning, jump to the end
      if (nextIndex < 0) {
        return projects.length - 1
      }

      return nextIndex
    })
  }

  const goToSlide = (index: number) => {
    setActiveIndex(index)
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
        ref={carouselRef}
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 50}%)` }}
      >
        {displayProjects.map((project, index) => (
          <div key={index} className="w-full md:w-1/2 flex-shrink-0 px-4">
            <div className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300 group h-full">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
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
            onClick={() => goToSlide(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === activeIndex % projects.length ? "bg-cyan-400 w-4" : "bg-zinc-600"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

