"use client"

import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Annual Day Celebration",
    date: "March 15, 2025",
    image: "/placeholder.svg?height=300&width=500",
    description: "Join us for a spectacular showcase of talent at our Annual Day celebration.",
  },
  {
    id: 2,
    title: "Science Exhibition",
    date: "April 10, 2025",
    image: "/placeholder.svg?height=300&width=500",
    description: "Witness innovative projects and experiments at our annual Science Exhibition.",
  },
  {
    id: 3,
    title: "Annual Sports Meet",
    date: "May 5, 2025",
    image: "/placeholder.svg?height=300&width=500",
    description: "Cheer for our athletes as they compete in various sports at our Annual Sports Meet.",
  },
]

export default function EventsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [animatedItems, setAnimatedItems] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Get the index from the data attribute
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setAnimatedItems((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    )

    const eventElements = document.querySelectorAll(".event-card")
    eventElements.forEach((el) => {
      observer.observe(el)
    })

    return () => {
      eventElements.forEach((el) => {
        observer.unobserve(el)
      })
    }
  }, [])

  return (
    <div ref={sectionRef} className="py-20 bg-smoke relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-secondary">
            Upcoming <span className="text-primary">Events</span>
          </h2>
          <p className="text-body text-lg">Stay updated with the latest happenings at P K International School</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              data-index={index}
              className={`event-card bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-3d transition-all duration-500 transform ${
                animatedItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              } hover:-translate-y-2 group`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-primary mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="text-sm">{event.date}</span>
                </div>
                <h3 className="text-xl font-semibold font-heading mb-2 text-secondary group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-body mb-4">{event.description}</p>
                <Button className="bg-primary hover:bg-primary-600 text-white shadow-soft group-hover:shadow-teal-glow transition-all duration-300">
                  Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

