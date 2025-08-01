"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Our Work", path: "/our-work" },
  { name: "About Us", path: "/about-us" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-black text-white py-3 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="https://storage.googleapis.com/websiteimage/Cosmaya%20Logo%20Latest%20(2).png"
            alt="Cosmaya Logo"
            width={300}
            height={100}
            className="h-16 md:h-20 w-auto"
            unoptimized
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={`hover:text-cyan-400 transition-colors ${pathname === item.path ? "text-cyan-400" : ""}`}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/contact">
            <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-5 py-2">
              Let's Talk
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-95 pt-16">
          <div className="flex flex-col items-center space-y-4 p-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`text-lg hover:text-cyan-400 transition-colors ${
                  pathname === item.path ? "text-cyan-400" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-5 py-2 mt-2">
                Let's Talk
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

