"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef } from "react"
import Header from "@/components/Header"
export default function DereinneHomepage() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")

      gsap.registerPlugin(ScrollTrigger)

      // Hero section animation
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out",
          },
        )
      }
    }

    loadGSAP()
  }, [])

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <Header />
      <section ref={heroRef} className="hero-background bg-primary py-20 px-4 min-h-screen flex items-center justify-center">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-accent text-white">Influencer Marketing Company</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            You don't need another influencer plug. You need a system.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty">
            We work with brand and agency teams to plan, manage, and deliver creator campaigns that are fast, compliant
            and measurable. From strategy, sourcing to execution and reporting, we are the backend engine you can trust.
          </p>
          <Button size="lg" className="bg-secondary text-primary-foreground hover:bg-secondary/90">
            Start Your Campaign
          </Button>
        </div>
      </section>
    </div>
  )
}