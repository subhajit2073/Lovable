"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Linkedin } from "lucide-react"
import { PageBackground } from "@/components/page-background"

export default function AboutUs() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const team = [
    {
      name: "Jinu Babu",
      role: "Solution & Gen AI Architect",
      image: "https://storage.googleapis.com/websiteimage/Jinu%20high%20res.jpg",
      linkedin: "https://www.linkedin.com/in/jinoos/",
    },
    {
      name: "Ajith Aravind",
      role: "Solution & Gen AI Architect",
      image: "https://storage.googleapis.com/websiteimage/Ajith%20Photo.jpg",
      linkedin: "https://www.linkedin.com/in/ajitharavind/",
    },
    {
      name: "Subhajit Das",
      role: "Product and Design",
      image: "https://storage.googleapis.com/websiteimage/Subhajit_Updated%20(1).jpg",
      linkedin: "https://www.linkedin.com/in/subhajit05/",
    },
    {
      name: "Anoop C Sekhar",
      role: "Digital Infrastructure and Security",
      image: "https://storage.googleapis.com/websiteimage/Photo.jpg",
      linkedin: "https://www.linkedin.com/in/anoop-c-sekhar/",
    },
  ]

  return (
    <div className="min-h-screen">
      <PageBackground />
      <div className="py-20 px-6 md:px-12 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-cyan-400">Cosmaya</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              With extensive experience in several generations of technology transitions, we seek to actively help shape
              the adoption and value realisation of Generative AI.
            </p>
          </div>

          {/* Our Story Section */}
          <section className="mb-20">
            <div className="bg-zinc-900/80 rounded-2xl p-10 border border-zinc-800">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">Our Story</h3>
                  <p className="mb-6 text-gray-300">
                    Founded in 2021, Cosmaya emerged from a simple yet powerful idea: to democratize access to
                    generative AI technology and help businesses leverage its transformative potential.
                  </p>

                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">Our Vision</h3>
                  <p className="mb-6 text-gray-300">
                    Our vision is to harness the power of AI to solve human problems.
                  </p>

                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">Our Mission</h3>
                  <p className="text-gray-300">
                    We're on a mission to empower people to take control of their finances and achieve their goals. We
                    believe that everyone should have access to the tools and resources they have and make smart
                    financial decisions.
                  </p>
                </div>
                <div className="relative h-64 md:h-auto rounded-xl overflow-hidden">
                  <Image
                    src="https://storage.googleapis.com/websiteimage/121278.jpg"
                    alt="Cosmaya team"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Our Values Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-10 text-center">
              Our <span className="text-cyan-400">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Innovation",
                  description: "We constantly push the boundaries of what's possible with AI technology",
                },
                {
                  title: "Collaboration",
                  description: "We work closely with our clients to understand their unique challenges",
                },
                {
                  title: "Integrity",
                  description: "We're committed to ethical AI development and transparent business practices",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/80 p-8 rounded-xl border border-zinc-800 hover:border-cyan-400 transition-colors"
                >
                  <h3 className="text-xl font-bold mb-4 text-cyan-400">{value.title}</h3>
                  <p className="text-gray-300">{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-10 text-center">
              Our <span className="text-cyan-400">Team</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/80 rounded-xl p-8 border border-zinc-800 hover:border-cyan-400 transition-all duration-300 flex flex-col items-center text-center"
                >
                  <div className="relative w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-zinc-800">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover object-top filter grayscale"
                      unoptimized={member.image.startsWith("https://") || member.image.startsWith("http://")}
                    />
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <h3 className="text-xl font-bold">{member.name}</h3>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin size={20} />
                      </a>
                    </div>
                    <p className="text-cyan-400">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section>
            <div className="bg-gradient-to-r from-cyan-900/30 to-cyan-700/30 p-12 rounded-2xl border border-cyan-800 text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to Work With Us?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
                Let's discuss how Cosmaya can help you achieve your AI goals
              </p>
              <Link href="/contact" scroll={false}>
                <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-8 py-6 text-lg">
                  Let's Talk
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

