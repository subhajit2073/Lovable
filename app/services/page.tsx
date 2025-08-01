"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { RoadmapSection } from "./roadmap-section"
import { Users, FileText, ClipboardCheck, ShoppingCart, Palette, Code, Rocket } from "lucide-react"
import { PageBackground } from "@/components/page-background"

export default function Services() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const services = [
    {
      title: "Collect and Validate Ideas",
      description:
        "With COSMAYA, you can seamlessly collect and validate innovative ideas for your next Generative AI product. Leverage our curated workflows and AI-powered insights to transform concepts into impactful, production-ready solutions",
      image:
        "https://storage.googleapis.com/websiteimage/DALL·E%202025-03-14%2000.12.22%20-%20A%20modern%20and%20visually%20appealing%20illustration%20representing%20the%20process%20of%20collecting%20and%20validating%20ideas.%20The%20image%20should%20include%20diverse%20people%20coll.webp",
      features: [
        "We collect ideas from various inspirations and user needs.",
        "Analyze them for improvements and alignment.",
        "Finalize concepts for seamless production.",
      ],
    },
    {
      title: "Idea to MVP",
      description:
        "With COSMAYA, you can turn your AI ideas into a functional MVP to effortlessly, leveraging streamlined workflows and scalable solutions.",
      image:
        "https://storage.googleapis.com/websiteimage/DALL·E%202025-03-14%2001.35.26%20-%20A%20futuristic%20and%20modern%20digital%20artwork%20representing%20the%20journey%20from%20an%20idea%20to%20a%20final%20product.%20The%20image%20should%20depict%20a%20seamless%20transformation%20fr.webp",
      features: [
        "We refine AI Concepts into actionable designs",
        "Develop prototypes to test functionality and performance.",
        "Launch an MVP ready for real-world validation.",
      ],
    },
    {
      title: "MVP to Awesome Product",
      description:
        "We take your MVP to next level with enhanced features, refined design, robust engineering and top notch security.",
      image:
        "https://storage.googleapis.com/websiteimage/DALL·E%202025-03-14%2001.49.27%20-%20A%20realistic%20and%20modern%20digital%20artwork%20representing%20the%20journey%20of%20transforming%20an%20MVP%20into%20a%20refined%2C%20fully-featured%20product.%20The%20image%20should%20symbol.webp",
      features: [
        "We enhance your MVP with advanced features and functionality.",
        "Refine the design for better user experience and Scalability.",
        "Ensure top-notch security and engineering for a production-ready product.",
      ],
    },
  ]

  const approachSteps = [
    {
      title: "Discovery",
      description:
        "We begin by understanding your business goals, target audience, and technical requirements to create a solid foundation for your AI solution.",
      icon: "🔍",
    },
    {
      title: "Design",
      description:
        "Our team creates detailed wireframes and prototypes, focusing on intuitive user experiences that maximize the value of your AI application.",
      icon: "✏️",
    },
    {
      title: "Development",
      description:
        "We build your solution using agile methodologies, ensuring regular updates and flexibility to adapt to changing requirements.",
      icon: "💻",
    },
    {
      title: "Deploy",
      description:
        "We handle the deployment process with rigorous testing and optimization, ensuring your AI solution performs reliably at scale.",
      icon: "🚀",
    },
  ]

  const roadmapStages = [
    {
      title: "Discovery",
      duration: "(2 Weeks)",
      description: "Conduct research to minimize risks and validate ideas.",
      icon: "🔍",
    },
    {
      title: "Design",
      duration: "(3 Weeks)",
      description: "Use real-time collaboration tools like Figma for design iteration.",
      icon: "✏️",
    },
    {
      title: "Development",
      duration: "(6-8 Weeks, Deploy Every 2 Weeks)",
      description: "Agile development with sprint-based releases every two weeks.",
      icon: "💻",
    },
    {
      title: "Launch",
      duration: "(1 Week, Post-Deploy Monitoring)",
      description: "Gather data, monitor performance, and plan future updates.",
      icon: "🚀",
    },
  ]

  const launchDetails = [
    {
      title: "Discovery",
      duration: "(2 Weeks)",
      icon: ShoppingCart,
      iconBg: "bg-blue-500",
      people: "Product Manager, Designer, Techlead",
      tools: "Slack, Figma, Miro",
      deliverables: "Roadmap, Solution Architecture, Wireframes, Clickable Prototype, Techstack",
    },
    {
      title: "Design",
      duration: "(3 Weeks)",
      icon: Palette,
      iconBg: "bg-purple-500",
      people: "Product Manager, Designer, Techlead",
      tools: "Slack, Figma, Miro",
      deliverables: "Roadmap, Solution Architecture, Wireframes, Clickable Prototype, Techstack",
    },
    {
      title: "Development",
      duration: "(6-8 Weeks)",
      icon: Code,
      iconBg: "bg-green-500",
      people: "Product Manager, Designer, Techlead",
      tools: "Slack, Figma, Miro",
      deliverables: "Roadmap, Solution Architecture, Wireframes, Clickable Prototype, Techstack",
    },
    {
      title: "Launch",
      duration: "(1 Week)",
      icon: Rocket,
      iconBg: "bg-red-500",
      people: "Product Manager, Designer, Techlead",
      tools: "Slack, Figma, Miro",
      deliverables: "Roadmap, Solution Architecture, Wireframes, Clickable Prototype, Techstack",
    },
  ]

  return (
    <div className="min-h-screen">
      <PageBackground />
      <div className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-cyan-400">Services</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Discover how Cosmaya's generative AI solutions can transform your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* First two cards in a 2-column grid */}
            {services.slice(0, 2).map((service, index) => (
              <div
                key={index}
                className="bg-zinc-900/80 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover"
                    unoptimized={service.image.startsWith("https://storage.googleapis.com/")}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-4 text-cyan-400">{service.title}</h2>
                  <p className="mb-6 text-gray-300">{service.description}</p>
                  <h3 className="text-lg font-semibold mb-3">Key Features:</h3>
                  <ul className="mb-6 space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-cyan-400 mr-2">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="bg-zinc-800 hover:bg-zinc-700 text-cyan-400 border border-cyan-400 rounded-full">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Third card in horizontal layout */}
          <div className="mt-10">
            <div className="bg-zinc-900/80 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative aspect-[16/9] md:h-full w-full overflow-hidden">
                  <Image
                    src={services[2].image || "/placeholder.svg"}
                    alt={services[2].title}
                    fill
                    className="object-cover"
                    unoptimized={services[2].image.startsWith("https://storage.googleapis.com/")}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-4 text-cyan-400">{services[2].title}</h2>
                  <p className="mb-6 text-gray-300">{services[2].description}</p>
                  <h3 className="text-lg font-semibold mb-3">Key Features:</h3>
                  <ul className="mb-6 space-y-2">
                    {services[2].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-cyan-400 mr-2">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="bg-zinc-800 hover:bg-zinc-700 text-cyan-400 border border-cyan-400 rounded-full">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Our Approach Section */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-cyan-400">Approach</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto text-gray-300">
                Our approach is designed to help you build effectively and efficiently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {approachSteps.map((step, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/80 rounded-xl p-8 border border-zinc-800 hover:border-cyan-400 transition-all duration-300 flex flex-col items-center text-center"
                >
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-xl font-bold mb-4 text-cyan-400">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Product Launch Roadmap Section */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Product Launch <span className="text-cyan-400">Roadmap</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto text-gray-300">
                Our proven process to take your product from concept to successful launch
              </p>
            </div>

            <RoadmapSection stages={roadmapStages} />
          </div>

          {/* Product Launch Detail Section */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Product Launch <span className="text-cyan-400">Details</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto text-gray-300">
                A detailed breakdown of each phase in our product launch process
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {launchDetails.map((detail, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/80 rounded-xl overflow-hidden border border-zinc-800 hover:border-cyan-400 transition-all duration-300 shadow-lg"
                >
                  {/* Header */}
                  <div className="flex flex-col items-center p-4 text-center">
                    <h3 className="text-xl font-bold text-cyan-400">{detail.title}</h3>
                    <p className="text-sm text-gray-400">{detail.duration}</p>
                    <div
                      className={`w-16 h-16 ${detail.iconBg} rounded-full flex items-center justify-center mt-2 mb-2`}
                    >
                      <detail.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="border-2 border-cyan-400 rounded-xl m-4 p-6">
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <Users className="w-5 h-5 mr-2 text-cyan-400" />
                        <h4 className="font-bold text-white">People</h4>
                      </div>
                      <p className="text-gray-300">{detail.people}</p>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <FileText className="w-5 h-5 mr-2 text-cyan-400" />
                        <h4 className="font-bold text-white">Tools</h4>
                      </div>
                      <p className="text-gray-300">{detail.tools}</p>
                    </div>

                    <div>
                      <div className="flex items-center mb-2">
                        <ClipboardCheck className="w-5 h-5 mr-2 text-cyan-400" />
                        <h4 className="font-bold text-white">Deliverables</h4>
                      </div>
                      <p className="text-gray-300">{detail.deliverables}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-32 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Contact us today to discuss how our AI services can help your business grow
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

