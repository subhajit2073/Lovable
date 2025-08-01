"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PageBackground } from "@/components/page-background"
import { Mail, Send, CheckCircle } from "lucide-react"

export default function Contact() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // In a real application, you would send the form data to your backend
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formState)
    // })

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({
      name: "",
      email: "",
      company: "",
      message: "",
    })
  }

  return (
    <div className="min-h-screen">
      <PageBackground />
      <div className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Let's <span className="text-cyan-400">Talk</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Have a project in mind? Get in touch with us to discuss how we can help bring your ideas to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-zinc-900/80 rounded-xl p-8 border border-zinc-800">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-cyan-400 mb-6" />
                  <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
                  <p className="text-gray-300 mb-6">
                    Your message has been sent successfully. We'll get back to you as soon as possible.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-cyan-400 border border-cyan-400 rounded-full"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        className="bg-zinc-800 border-zinc-700 focus:border-cyan-400 focus:ring-cyan-400"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        className="bg-zinc-800 border-zinc-700 focus:border-cyan-400 focus:ring-cyan-400"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-1">
                        Company Name
                      </label>
                      <Input
                        id="company"
                        name="company"
                        value={formState.company}
                        onChange={handleChange}
                        className="bg-zinc-800 border-zinc-700 focus:border-cyan-400 focus:ring-cyan-400"
                        placeholder="Your Company"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                        Your Message <span className="text-cyan-400">*</span>
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        className="bg-zinc-800 border-zinc-700 focus:border-cyan-400 focus:ring-cyan-400 min-h-[150px]"
                        placeholder="Tell us about your project or inquiry..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-6 py-5 w-full md:w-auto flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* Contact Information */}
            <div className="flex flex-col justify-between">
              <div className="bg-zinc-900/80 rounded-xl p-8 border border-zinc-800 mb-8">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Mail className="text-cyan-400 mr-3 h-5 w-5 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:info@cosmaya.co.in"
                        className="text-gray-300 hover:text-cyan-400 transition-colors"
                      >
                        info@cosmaya.co.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-900/30 to-cyan-700/30 p-8 rounded-xl border border-cyan-800">
                <h2 className="text-2xl font-bold mb-4">Ready to Innovate?</h2>
                <p className="text-gray-300 mb-6">
                  Whether you're looking to validate an idea, build an MVP, or enhance an existing product, our team is
                  ready to help you leverage the power of generative AI.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <span>Expert consultation on AI implementation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <span>Tailored solutions for your business needs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <span>Ongoing support and optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-10 text-center">
              Frequently Asked <span className="text-cyan-400">Questions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  question: "What types of businesses do you work with?",
                  answer:
                    "We work with businesses of all sizes, from startups to enterprises, across various industries. Our solutions are tailored to meet the specific needs of each client.",
                },
                {
                  question: "How long does it take to develop an MVP?",
                  answer:
                    "The timeline for MVP development varies depending on the complexity of the project. Typically, we can deliver a functional MVP within 4-8 weeks.",
                },
                {
                  question: "Do you offer ongoing support after project completion?",
                  answer:
                    "Yes, we provide ongoing support and maintenance services to ensure your solution continues to perform optimally and can evolve with your business needs.",
                },
                {
                  question: "What is your approach to data privacy and security?",
                  answer:
                    "We prioritize data privacy and security in all our projects. We implement industry-standard security measures and comply with relevant regulations to protect your data.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-zinc-900/80 p-8 rounded-xl border border-zinc-800">
                  <h3 className="text-xl font-bold mb-4 text-cyan-400">{faq.question}</h3>
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

