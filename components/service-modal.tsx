"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Check } from "lucide-react"

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description: string
  image: string
  features: string[]
}

export function ServiceModal({ isOpen, onClose, title, description, image, features }: ServiceModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl bg-zinc-900 border-zinc-800 p-0 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="relative h-[300px] md:h-full">
            <Image
              src={image || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover"
              unoptimized={image.startsWith("https://storage.googleapis.com/")}
            />
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-6">{title}</h2>
            <p className="text-gray-300 mb-8 text-lg">{description}</p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <Check className="text-cyan-400 mr-3 h-6 w-6 mt-1" />
                  <p className="text-gray-200">{feature}</p>
                </div>
              ))}
            </div>

            <Button
              className="bg-cyan-400 hover:bg-cyan-500 text-black font-medium rounded-full px-8 py-6 text-lg mt-8"
              onClick={() => (window.location.href = "/contact")}
            >
              Request A Free Demo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

