"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PageBackground } from "@/components/page-background"

export default function PrivacyPolicy() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen">
      <PageBackground />
      <div className="py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Privacy <span className="text-cyan-400">Policy</span>
            </h1>
            <p className="text-xl text-gray-300">Last Updated: March 18, 2025</p>
          </div>

          <div className="prose prose-lg prose-invert max-w-none bg-zinc-900/70 p-8 rounded-xl">
            <h2>1. Introduction</h2>
            <p>
              Welcome to Cosmaya ("we," "our," or "us"). We are committed to protecting your privacy and handling your
              data in an open and transparent manner. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit our website or use our services.
            </p>

            <h2>2. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address, phone number, and other contact details you
                provide when contacting us or signing up for our services.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you use our website and services, including IP
                address, browser type, pages visited, and time spent on our site.
              </li>
              <li>
                <strong>Device Information:</strong> Information about the device you use to access our website,
                including hardware model, operating system, and unique device identifiers.
              </li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We may use the information we collect for various purposes, including:</p>
            <ul>
              <li>Providing, maintaining, and improving our services</li>
              <li>Responding to your inquiries and providing customer support</li>
              <li>Sending you updates, newsletters, and marketing communications</li>
              <li>Analyzing usage patterns to enhance user experience</li>
              <li>Protecting against unauthorized access and fraud</li>
            </ul>

            <h2>4. Data Sharing and Disclosure</h2>
            <p>We may share your information with:</p>
            <ul>
              <li>Service providers who perform services on our behalf</li>
              <li>Business partners with whom we offer co-branded services</li>
              <li>Legal authorities when required by law or to protect our rights</li>
            </ul>

            <h2>5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission
              over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>6. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to or restrict certain processing activities</li>
              <li>Data portability</li>
            </ul>

            <h2>7. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last Updated" date.
            </p>

            <h2>8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:info@cosmaya.co.in" className="text-cyan-400 hover:text-cyan-300">
                info@cosmaya.co.in
              </a>
              .
            </p>
          </div>

          <div className="mt-16 text-center">
            <Link href="/">
              <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-6">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

