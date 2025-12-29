'use client'

import Image from "next/image"

export default function Customers() {
  const logos = [
    "/assets/logo/logo-1.png", // placeholder logos
    "/assets/logo/logo-2.png",
    "/assets/logo/logo-3.png",
    "/assets/logo/logo-4.png",
  ]

  return (
    <section id="Customers" className="py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
           افتخار ماست که مورد اعتماد کسب‌وکارها هستیم 🌺
        </h3>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {logos.map((src, index) => (
            <div
              key={index}
              className="flex justify-center items-center p-4 transition transform hover:scale-110"
            >
              <Image
                src={src}
                alt={`Customer logo ${index + 1}`}
                className="h-16 w-auto opacity-80 dark:opacity-90"
                width={50}
                height={50}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
