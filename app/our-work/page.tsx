"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { PageBackground } from "@/components/page-background"

export default function OurWork() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const projects = [
    {
      title: "TRAM Global Inc",
      description: "An innovative mobile app that helps users measure and reduce emissions from transportation.",
      image: "https://storage.googleapis.com/websiteimage/TRAM%20Global%20Inc.jpg",
      tags: ["Carbon Footprint", "Sustainable Mobility"],
    },
    {
      title: "Orpheus",
      description:
        "Intelligent Talent Acquisition platform that eases the process of evaluation, shortlisting and interviews of candidates.",
      image: "https://storage.googleapis.com/websiteimage/Orpheus.png",
      tags: ["HR Tech", "AI Recruitment"],
    },
    {
      title: "TutorAssist",
      description: "An AI-powered personal study and preparation guide for students and parents.",
      image: "https://storage.googleapis.com/websiteimage/Tutor%20Assist.png",
      tags: ["Education", "AI Tutoring"],
    },
    {
      title: "paveURpath",
      description: "An AI companion for the long journey of securing permanent residency.",
      image: "https://storage.googleapis.com/websiteimage/paveURpath.jpg",
      tags: ["Immigration Assistance", "AI Guidance"],
    },
    {
      title: "evWIZ",
      description: "Intelligent assistance for easier purchase and ownership of electric vehicles.",
      image: "https://storage.googleapis.com/websiteimage/evWiz.png",
      tags: ["Smart Charging", "Sustainable Mobility"],
    },
    {
      title: "SageSpark",
      description:
        "Transform ideas into investment-ready ventures with multi-agent AI system that accelerates business journey.",
      image: "https://storage.googleapis.com/websiteimage/SageSparkimg.jpg",
      tags: ["Venture Acceleration", "Multi-Agent AI"],
    },
  ]

  return (
    <div className="min-h-screen">
      <PageBackground />
      <div className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-cyan-400">Work</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Explore our portfolio of innovative AI solutions that have helped businesses transform and grow
            </p>
          </div>

          <div className="space-y-10">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-zinc-900/80 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Image on the left */}
                  <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover object-center"
                      unoptimized={project.image.startsWith("https://storage.googleapis.com/")}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  {/* Content on the right */}
                  <div className="p-8 md:p-10 flex flex-col justify-center min-h-[300px] md:min-h-[400px]">
                    <h2 className="text-2xl font-bold mb-4">{project.title}</h2>
                    <p className="mb-6 text-gray-300">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="bg-zinc-800 text-cyan-400 px-3 py-1 rounded-full text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <h2 className="text-3xl font-bold mb-6">Have a Project in Mind?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Let's discuss how we can help bring your ideas to life with our AI expertise
            </p>
            <Link href="/contact" scroll={false}>
              <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-8 py-6 text-lg">
                Let's Talk
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

