import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { ServiceCard } from "@/components/service-card"
import { SmoothCarousel } from "@/components/smooth-carousel"
import { PageBackground } from "@/components/page-background"

export default function Home() {
  const services = [
    {
      title: "Collect and Validate Ideas",
      description: "Creating or improving products to meet our user needs.",
      icon: "💡",
      modalContent: {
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
    },
    {
      title: "Idea to MVP",
      description: "From the Idea we build a rapid MVP that you can take to your customers.",
      icon: "🚀",
      modalContent: {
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
    },
    {
      title: "MVP to Awesome Product",
      description: "We take your MVP to next level with new features, design and engineering.",
      icon: "✨",
      modalContent: {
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
    },
  ]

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
    <div className="min-h-screen relative">
      <PageBackground />

      {/* Hero Section with Background Image */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://storage.googleapis.com/websiteimage/DALL·E%202025-03-14%2000.36.14%20-%20A%20sleek%2C%20futuristic%2C%20and%20minimalistic%20background%20image%20suitable%20for%20a%20Generative%20AI%20studio%20website.%20The%20image%20should%20feature%20abstract%20digital%20waves%2C%20n.webp"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full py-12 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-cyan-400">COSMAYA</span> is a Generative AI Studio
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl">
                We build Gen AI products and applications for startups and enterprises.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services" scroll={false}>
                  <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-8 py-6 text-lg">
                    Explore Our Services
                  </Button>
                </Link>
                <Link href="/our-work" scroll={false}>
                  <Button
                    variant="outline"
                    className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-full px-8 py-6 text-lg"
                  >
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient for blending to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 px-6 md:px-12" id="services">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              What we <span className="text-cyan-400">do</span>
            </h2>
            <Link
              href="/services"
              scroll={false}
              className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span className="mr-2">View Our Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                modalContent={service.modalContent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section className="relative py-20 px-6 md:px-12" id="our-work">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our <span className="text-cyan-400">Work</span>
            </h2>
            <Link
              href="/our-work"
              scroll={false}
              className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span className="mr-2">View All Projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <SmoothCarousel projects={projects} />
        </div>
      </section>

      {/* About Us Section */}
      <section className="relative py-20 px-6 md:px-12" id="about-us">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              About <span className="text-cyan-400">Us</span>
            </h2>
            <Link
              href="/about-us"
              scroll={false}
              className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span className="mr-2">Learn More</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col justify-center">
              <p className="text-lg mb-6 text-gray-300">
                Founded in 2021, Cosmaya emerged from a simple yet powerful idea: to democratize access to generative AI
                technology and help businesses leverage its transformative potential.
              </p>
              <p className="text-lg mb-6 text-gray-300">
                We have extensive experience in building products and applications for enterprises and consumers. We
                understand what it takes to go from an idea to a product that works at scale.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["Innovation", "Collaboration", "Integrity"].map((value, index) => (
                  <span key={index} className="bg-zinc-800 text-cyan-400 px-4 py-2 rounded-full text-sm">
                    {value}
                  </span>
                ))}
              </div>
              <Link href="/about-us" scroll={false} className="mt-8 inline-block">
                <Button className="bg-zinc-800 hover:bg-zinc-700 text-cyan-400 border border-cyan-400 rounded-full mt-4">
                  Meet Our Team
                </Button>
              </Link>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden">
              <Image
                src="https://storage.googleapis.com/websiteimage/silhouette-confident-businesspeople.jpg"
                alt="Cosmaya team"
                fill
                className="object-cover object-center"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-cyan-900/30 to-cyan-700/30 p-12 rounded-2xl border border-cyan-800">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business with AI?</h2>
            <p className="text-xl mb-8 max-w-2xl">
              Let's discuss how Cosmaya can help you leverage the power of generative AI
            </p>
            <Link href="/contact" scroll={false}>
              <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-8 py-6 text-lg">
                Let's Talk
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

