"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef, useState } from "react"
import { HoverEffect } from "@/components/ui/card-hover";
import Header from "@/components/Header"
export default function DereinneHomepage() {
  const heroRef = useRef<HTMLElement>(null)

  const projects = [
    {
      title: "Influencer Marketing",
      description: "We connect your brand with the right influencers to create authentic and engaging campaigns that resonate with your target audience.",
      link: "#"
    },
    {
      title: "UGC Campaigns",
      description: "Harness the power of user-generated content to build trust and social proof. We manage UGC campaigns from start to finish.",
      link: "#"
    },
    {
      title: "Product Seeding",
      description: "Get your products into the hands of relevant creators and influencers to generate organic buzz and reviews.",
      link: "#"
    },
    {
      title: "Social Media Management",
      description: "We manage your social media channels to grow your audience, increase engagement, and drive conversions.",
      link: "#"
    },
    {
      title: "Content Creation",
      description: "Our network of creators can produce high-quality content for your brand, from photos and videos to blog posts and articles.",
      link: "#"
    },
    {
      title: "Brand Strategy",
      description: "We help you develop a comprehensive brand strategy that aligns with your business goals and resonates with your target audience.",
      link: "#"
    }
  ];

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
          

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">Nurture Influence.</h1>

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto text-pretty">
            Built for brand owners who see influence as more than hype. Dereinne helps you nurture long-term value for
            your products using creators and influencers.
          </p>

          {/* Waitlist form */}
          <div className="max-w-xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                // handled in component via inline handler below
              }}
              className="flex flex-col sm:flex-row items-center gap-3 justify-center"
              id="waitlist-form"
            >
              <EmailWaitlistInput />
            </form>

            <p className="text-sm font-bold mt-4" style={{ color: "var(--accent)" }}>Become one of our earliest believers</p>
          </div>
        </div>
      </section>
      <section className="hero-background bg-primary py-10 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-white">Our Services</h2>
          <HoverEffect items={projects} />
        </div>
      </section>
    </div>
  )
}

function EmailWaitlistInput() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  const saveEmail = (emailToSave: string) => {
    try {
      setStatus("saving")
      const key = "dereinne_waitlist_emails"
      const raw = localStorage.getItem(key)
      const list: string[] = raw ? JSON.parse(raw) : []
      if (!list.includes(emailToSave)) {
        list.push(emailToSave)
        localStorage.setItem(key, JSON.stringify(list))
      }
      setStatus("saved")
      setError(null)
      setEmail("")
      setTimeout(() => setStatus("idle"), 1600)
    } catch (err) {
      setStatus("error")
      setError("Could not save your email. Please try again.")
    }
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)
    const trimmed = email.trim().toLowerCase()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!trimmed) {
      setError("Email is required")
      return
    }
    if (!emailRegex.test(trimmed)) {
      setError("Please enter a valid email address")
      return
    }
    saveEmail(trimmed)
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full">
        <div className="flex w-full rounded-full overflow-hidden border-2 border-white/20">
          <input
            aria-label="Email for waitlist"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3 text-black bg-white/95 placeholder:text-black/40 outline-none"
          />

          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center bg-secondary px-6 py-3 text-sm font-medium text-primary-foreground cursor-pointer hover:bg-secondary/90"
            aria-live="polite"
          >
            {status === "saving" ? "Saving..." : "Count me in"}
          </button>
        </div>
      </div>

      {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
      {status === "saved" && <p className="mt-2 text-sm text-green-200">Thanks — you’re on the list.</p>}
    </div>
  )
}