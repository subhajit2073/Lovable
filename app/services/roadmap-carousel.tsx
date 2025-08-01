"use client"

import { useRef, useState, useEffect } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

export function RoadmapCarousel({ stages }) {
  const scrollContainerRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)
  const [activeStage, setActiveStage] = useState(0)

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
    <div className="relative bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
      {/* Navigation Arrows */}
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 z-10 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
          aria-label="Previous stage"
        >
          <ChevronLeft size={24} />
        </button>
      )}

      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 z-10 transform -translate-y-1/2 bg-zinc-800/80 hover:bg-zinc-700 text-white p-2 rounded-full"
          aria-label="Next stage"
        >
          <ChevronRight size={24} />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="overflow-x-auto hide-scrollbar"
        style={{ scrollSnapType: "x mandatory" }}
      >
        <div className="flex min-w-max">
          {stages.map((stage, index) => (
            <div
              key={index}
              className="w-full md:w-[80vw] lg:w-[60vw] max-w-4xl flex-shrink-0 p-8 md:p-12"
              style={{ scrollSnapAlign: "start" }}
            >
              <div className="relative py-20">
                {/* Timeline */}
                <div className="absolute left-0 right-0 top-1/2 h-1 bg-zinc-700 transform -translate-y-1/2">
                  {/* Arrow at the end if last stage */}
                  {index === stages.length - 1 && (
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                      <ArrowRight className="text-zinc-700 h-6 w-6" />
                    </div>
                  )}
                </div>

                {/* Duration Label (if not the last stage) */}
                {index < stages.length - 1 && (
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 mt-[-30px]">
                    <span className="text-gray-400 text-sm">{stage.duration}</span>
                  </div>
                )}

                {/* Stage Icon */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-10 h-10 rounded-full bg-cyan-400 flex items-center justify-center shadow-lg border-2 border-zinc-900">
                    <stage.icon className="w-5 h-5 text-black" />
                  </div>
                </div>

                {/* Stage Content */}
                <div className="mt-16 text-center">
                  <h3 className="text-2xl font-bold text-cyan-400">{stage.title}</h3>
                  <p className="text-gray-300 mt-4 max-w-lg mx-auto">{stage.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage Indicators */}
      <div className="flex justify-center pb-6">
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

// Add this CSS to hide scrollbars but keep functionality
const customStyles = `
.hide-scrollbar {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;  /* Chrome, Safari and Opera */
}
`

