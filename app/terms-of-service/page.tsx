"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PageBackground } from "@/components/page-background"

export default function TermsOfService() {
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
              Terms of <span className="text-cyan-400">Service</span>
            </h1>
            <p className="text-xl text-gray-300">Last Updated: March 18, 2025</p>
          </div>

          <div className="prose prose-lg prose-invert max-w-none bg-zinc-900/70 p-8 rounded-xl">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Cosmaya website and services, you agree to be bound by these Terms of Service.
              If you do not agree to all the terms and conditions, you may not access or use our services.
            </p>

            <h2>2. Description of Services</h2>
            <p>
              Cosmaya provides generative AI solutions for businesses, including idea validation, MVP development, and
              product enhancement services. We may update, modify, or discontinue any aspect of our services at any time
              without prior notice.
            </p>

            <h2>3. User Accounts</h2>
            <p>
              Some of our services may require you to create an account. You are responsible for maintaining the
              confidentiality of your account credentials and for all activities that occur under your account. You
              agree to notify us immediately of any unauthorized use of your account.
            </p>

            <h2>4. Intellectual Property Rights</h2>
            <p>
              All content, features, and functionality of our website, including but not limited to text, graphics,
              logos, icons, images, audio clips, and software, are owned by Cosmaya or our licensors and are protected
              by copyright, trademark, and other intellectual property laws.
            </p>

            <h2>5. User Content</h2>
            <p>
              You retain ownership of any content you submit to us. By providing content to us, you grant us a
              worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, translate, and
              distribute your content in any existing or future media formats.
            </p>

            <h2>6. Prohibited Conduct</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use our services for any illegal purpose</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Interfere with or disrupt our services</li>
              <li>Attempt to gain unauthorized access to our systems</li>
            </ul>

            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Cosmaya shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, including but not limited to loss of profits, data, or use, arising
              out of or in connection with your use of our services.
            </p>

            <h2>8. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless Cosmaya and our officers, directors, employees, agents,
              and affiliates from and against any claims, liabilities, damages, losses, and expenses arising out of or
              in any way connected with your use of our services or violation of these Terms.
            </p>

            <h2>9. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India, without regard to its
              conflict of law provisions.
            </p>

            <h2>10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will provide notice of significant changes by
              posting the updated Terms on our website and updating the "Last Updated" date.
            </p>

            <h2>11. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at{" "}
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

