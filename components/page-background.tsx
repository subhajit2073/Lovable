import Image from "next/image"

export function PageBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Image
        src="https://storage.googleapis.com/websiteimage/DALL·E%202025-03-14%2000.36.14%20-%20A%20sleek%2C%20futuristic%2C%20and%20minimalistic%20background%20image%20suitable%20for%20a%20Generative%20AI%20studio%20website.%20The%20image%20should%20feature%20abstract%20digital%20waves%2C%20n.webp"
        alt="Background"
        fill
        className="object-cover opacity-20"
        unoptimized
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/80"></div>
    </div>
  )
}

