"use client"

import { useRef, useEffect, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

export function RoadmapSection({ stages }) {
  const scrollContainerRef = useRef(null)
  const [activeStage, setActiveStage] = useState(0)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  // Check scroll position to show/hide arrows
  const handleScroll = () => {
    if (!scrollContainerRef.current) return

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
    setShowLeftArrow(scrollLeft > 0)
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10)
  }

  // Scroll to next/previous stage
  const scrollToStage = (index) => {
    if (!scrollContainerRef.current) return

    const stageWidth = scrollContainerRef.current.scrollWidth / stages.length
    scrollContainerRef.current.scrollTo({
      left: index * stageWidth,
      behavior: "smooth",
    })
    setActiveStage(index)
  }

  // Scroll left/right
  const scrollLeft = () => {
    if (activeStage > 0) {
      scrollToStage(activeStage - 1)
    }
  }

  const scrollRight = () => {
    if (activeStage < stages.length - 1) {
      scrollToStage(activeStage + 1)
    }
  }

  // Initialize scroll event listener
  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll)
      return () => container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div className="relative bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden py-16">
      {/* Continuous Timeline Line - This spans the entire container */}
      <div className="absolute left-0 right-0 top-1/2 h-1 bg-zinc-700 transform -translate-y-1/2 z-0">
        {/* Arrow at the end */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
          <ArrowRight className="text-zinc-700 h-6 w-6" />
        </div>
      </div>

      {/* Navigation Arrows */}
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 z-20 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
          aria-label="Previous stage"
        >
          <ChevronLeft size={24} />
        </button>
      )}

      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 z-20 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
          aria-label="Next stage"
        >
          <ChevronRight size={24} />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="overflow-x-auto hide-scrollbar relative z-10"
        style={{ scrollSnapType: "x mandatory" }}
      >
        <div className="flex min-w-max">
          {stages.map((stage, index) => (
            <div
              key={index}
              className="w-full md:w-[80vw] lg:w-[60vw] max-w-4xl flex-shrink-0 p-8 md:p-12"
              style={{ scrollSnapAlign: "start" }}
            >
              <div className="relative py-24">
                {/* Duration Label (above the timeline) */}
                {index < stages.length - 1 && (
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 mt-[-30px] z-10">
                    <span className="text-gray-400 text-sm">{stage.duration}</span>
                  </div>
                )}

                {/* Stage Icon */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-12 h-12 rounded-full bg-cyan-400 flex items-center justify-center shadow-lg border-2 border-zinc-900 text-2xl">
                    {stage.icon}
                  </div>
                </div>

                {/* Stage Content - alternating above/below */}
                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-full max-w-[250px] ${
                    index % 2 === 0
                      ? "top-1/2 mt-16" // Below timeline for even stages (0, 2)
                      : "bottom-1/2 mb-16" // Above timeline for odd stages (1, 3)
                  }`}
                >
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-cyan-400">{stage.title}</h3>
                    <p className="text-gray-300 mt-2 text-sm">{stage.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage Indicators */}
      <div className="flex justify-center pb-6 relative z-10">
        {stages.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToStage(index)}
            className={`h-2 w-2 mx-1 rounded-full transition-all ${
              index === activeStage ? "bg-cyan-400 w-6" : "bg-zinc-600"
            }`}
            aria-label={`Go to stage ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

