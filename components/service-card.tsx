"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ServiceModal } from "./service-modal"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  modalContent?: {
    description: string
    image: string
    features: string[]
  }
}

export function ServiceCard({ title, description, icon, modalContent }: ServiceCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="bg-zinc-800 p-8 rounded-xl border border-zinc-700 hover:border-cyan-400 transition-colors group">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-4 text-cyan-400">{title}</h3>
      <p className="text-gray-300 mb-6">{description}</p>

      {modalContent ? (
        <>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-cyan-400 group-hover:text-cyan-300 flex items-center text-sm font-medium"
          >
            <span>Learn more</span>
            <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-1" />
          </button>

          <ServiceModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={title}
            description={modalContent.description}
            image={modalContent.image}
            features={modalContent.features}
          />
        </>
      ) : (
        <Link
          href="/services"
          className="text-cyan-400 group-hover:text-cyan-300 flex items-center text-sm font-medium"
        >
          <span>Learn more</span>
          <ArrowRight size={14} className="ml-1 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}

