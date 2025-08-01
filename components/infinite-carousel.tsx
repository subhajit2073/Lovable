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

interface InfiniteCarouselProps {
  projects: Project[]
}

export function InfiniteCarousel({ projects }: InfiniteCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null)
  const carouselRef = useRef<HTMLDivElement>(null)

  // Calculate how many items to show based on screen size
  const itemsPerView = 2
  const totalItems = projects.length

  // Handle auto-play
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % totalItems)
      }, 5000) // Change slide every 5 seconds
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current)
      }
    }
  }, [isAutoPlaying, totalItems])

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false)
  const handleMouseLeave = () => setIsAutoPlaying(true)

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % totalItems)
  }

  const prevSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + totalItems) % totalItems)
  }

  // Create a continuous array of projects for infinite scrolling
  const getVisibleProjects = () => {
    const visibleProjects = []
    for (let i = 0; i < itemsPerView + 2; i++) {
      const index = (activeIndex + i) % totalItems
      visibleProjects.push(projects[index])
    }
    return visibleProjects
  }

  return (
    <div
      className="relative w-full overflow-hidden py-8"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={carouselRef}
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
      <div className="flex gap-8 transition-transform duration-500 ease-in-out">
        <div className="flex w-full">
          {getVisibleProjects().map((project, index) => (
            <div
              key={index}
              className={`w-full md:w-1/2 flex-shrink-0 px-4 transition-all duration-500 ${
                index === 0
                  ? "opacity-50 scale-95"
                  : index === itemsPerView + 1
                    ? "opacity-50 scale-95"
                    : "opacity-100 scale-100"
              }`}
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
              }}
            >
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
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === activeIndex ? "bg-cyan-400 w-4" : "bg-zinc-600"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

