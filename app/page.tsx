"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef } from "react"

export default function DereinneHomepage() {
  const heroRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLElement>(null)
  const workflowRef = useRef<HTMLElement>(null)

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

      // Services cards animation
      if (servicesRef.current) {
        gsap.fromTo(
          servicesRef.current.querySelectorAll(".service-card"),
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: servicesRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      // Stats section animation
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.querySelectorAll(".stat-card"),
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      // Workflow cards animation
      if (workflowRef.current) {
        gsap.fromTo(
          workflowRef.current.querySelectorAll(".workflow-card"),
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: workflowRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      // Floating animation for icons
      gsap.to(".floating-icon", {
        y: -10,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3,
      })
    }

    loadGSAP()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/dereinne-logo-full.svg" alt="Dereinne Logo" className="h-12 w-auto" />
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
              How it Works
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="bg-primary py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-secondary text-secondary-foreground">Influencer Marketing Company</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 text-balance">
            You don't need another influencer plug. You need a system.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto text-pretty">
            We work with brand and agency teams to plan, manage, and deliver creator campaigns that are fast, compliant
            and measurable. From strategy, sourcing to execution and reporting, we are the backend engine you can trust.
          </p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Start Your Campaign
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Always-On Creator Engagement */}
            <Card className="service-card bg-card border-border overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Always-On Creator Engagement</h2>
                <p className="text-muted-foreground mb-6">
                  We manage long-term partnerships with creators, influencers and brand ambassadors. For FMCG, telcos,
                  FINTECH brands running year-round awareness, positioning or promotional campaigns.
                </p>
                <div className="relative">
                  <img
                    src="/african-creator-mobile-content.jpg"
                    alt="African creator creating mobile content"
                    className="rounded-lg w-full object-cover h-[300px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Sharp Content */}
            <Card className="service-card bg-card border-border overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Sharp-sharp content</h2>
                <p className="text-muted-foreground mb-6">
                  We source, brief and book UGC creators, nano to major influencers for fast, tactical content—no
                  delays, no drama. Perfect for product launches, seasonal promos and time-sensitive campaigns. You
                  brief us, we deliver sharp-sharp.
                </p>
                <div className="relative">
                  <div className="grid grid-cols-3 gap-2">
                    <img
                      src="/african-creator-grid-1.jpg"
                      alt="African creator 1"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                    <img
                      src="/african-creator-grid-2.jpg"
                      alt="African creator 2"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                    <img
                      src="/african-creator-grid-3.jpg"
                      alt="African creator 3"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                    <img
                      src="/african-creator-grid-4.jpg"
                      alt="African creator 4"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                    <img
                      src="/african-creator-grid-5.jpg"
                      alt="African creator 5"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                    <img
                      src="/african-creator-grid-6.jpg"
                      alt="African creator 6"
                      className="rounded-lg w-full h-24 object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Campaign Management */}
            <Card className="service-card bg-card border-border overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Campaign Management</h2>
                <p className="text-muted-foreground mb-6">
                  From strategy to execution, we handle planning, sourcing, timelines, content approvals and report
                  performance in record time. Ideal for teams that want to plug in Dereinne as their execution arm.
                </p>
                <div className="relative">
                  <img
                    src="/african-campaign-team.jpg"
                    alt="African campaign management team"
                    className="rounded-lg w-full object-cover h-[300px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* UGC Creator Engagement */}
            <Card className="service-card bg-card border-border overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">UGC Creator Engagement</h2>
                <p className="text-muted-foreground mb-6">
                  We produce brand-owned content at scale using everyday creators trained in visual storytelling. For
                  brands that want digital-first content without paying influencers.
                </p>
                <div className="relative">
                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src="/african-ugc-creator-1.jpg"
                      alt="African UGC creator 1"
                      className="rounded-lg w-full h-36 object-cover"
                    />
                    <img
                      src="/african-ugc-creator-2.jpg"
                      alt="African UGC creator 2"
                      className="rounded-lg w-full h-36 object-cover"
                    />
                    <img
                      src="/african-ugc-creator-3.jpg"
                      alt="African UGC creator 3"
                      className="rounded-lg w-full h-36 object-cover"
                    />
                    <img
                      src="/african-ugc-creator-4.jpg"
                      alt="African UGC creator 4"
                      className="rounded-lg w-full h-36 object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="bg-muted py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Built for results, not vibes.</h2>
              <p className="text-muted-foreground mb-8">
                Your business needs creator partnership engine from contracts to compliance, eliminate risks from your
                campaign.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Card className="stat-card bg-primary text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary-foreground">200+</div>
                    <div className="text-sm text-primary-foreground/80">Vetted Instagram UGC creators</div>
                  </CardContent>
                </Card>
                <Card className="stat-card bg-primary text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary-foreground">200+</div>
                    <div className="text-sm text-primary-foreground/80">Vetted TikTok UGC creators</div>
                  </CardContent>
                </Card>
                <Card className="stat-card bg-primary text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary-foreground">17</div>
                    <div className="text-sm text-primary-foreground/80">Campaigns executed</div>
                  </CardContent>
                </Card>
                <Card className="stat-card bg-primary text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary-foreground">0</div>
                    <div className="text-sm text-primary-foreground/80">Regulatory & contract risk</div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="relative">
              <img
                src="/african-social-media-dashboard.jpg"
                alt="African woman analyzing social media metrics"
                className="rounded-lg w-full object-cover h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section ref={workflowRef} id="how-it-works" className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">How we work</h2>
          <p className="text-muted-foreground mb-12">
            We plug into your workflow seamlessly or handle it fully. Your call.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="space-y-6">
              <Card className="workflow-card bg-purple-600 p-8 text-left">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-2">Campaign briefing</h3>
                  <p className="text-white/80">
                    You brief us via phone call, email or your preferred platform. We proceed to source the right
                    creators or the ones you've chosen.
                  </p>
                </CardContent>
              </Card>

              <Card className="workflow-card bg-yellow-600 p-8 text-left">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-2">Onboarding</h3>
                  <p className="text-white/80">
                    We vet for brand fit and alignment, then onboard the creator with timelines, contract and brief. We
                    handle signed contracts. Brand education optional.
                  </p>
                </CardContent>
              </Card>

              <Card className="workflow-card bg-teal-500 p-8 text-left">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-white mb-2">Delivery</h3>
                  <p className="text-white/80">
                    Content delivery and approval, then we proceed to get regulatory clearance before project goes live.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-muted py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Other services</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Product Seeding</h3>
                  <p className="text-muted-foreground mb-4">
                    We handle gifting campaigns to selected creators and manage delivery, disclosure and feedback. This
                    service is ideal for FMCG, beauty, tech, fashion and food brands launching a new product or looking
                    for authentic creator amplification.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Creator Programme Execution</h3>
                  <p className="text-muted-foreground mb-4">
                    We build and run internal brand creator programmes, from recruiting creators, running monthly
                    content drops, to reward structures. Ideal for brands ready to invest in the creator economy.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Twitter (X) Amplification</h3>
                  <ul className="text-muted-foreground space-y-1">
                    <li>
                      • <strong>Trending:</strong> Get your brand/product/ideas to be top 5 trending topic nationwide to
                      increase visibility.
                    </li>
                    <li>
                      • <strong>Impression management:</strong> Increase positive brand mentions to boost brand
                      sentiments.
                    </li>
                    <li>
                      • <strong>Amplification:</strong> Give your brand/product/ideas the extra nudge it needs to
                      succeed.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <img
                  src="/african-product-seeding.jpg"
                  alt="African creator unboxing product"
                  className="rounded-lg w-full object-cover h-[200px]"
                />
              </div>
              <div className="relative">
                <img
                  src="/african-creators-group.jpg"
                  alt="African creators group collaboration"
                  className="rounded-lg w-full object-cover h-[200px]"
                />
              </div>
              <div className="relative">
                <img
                  src="/african-social-media-dashboard.jpg"
                  alt="African social media amplification"
                  className="rounded-lg w-full object-cover h-[200px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6 text-balance">
            Great creator marketing needs more than great creators, it needs a system.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">Refer Dereinne and earn on each campaign, no story:</p>
          <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Start Partnership
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-foreground text-background py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact:</h3>
              <div className="space-y-2">
                <p>Email: refer@dereinne.com | Call: +234 708 044 4868</p>
                <p>Address: 7 Ibiyinka Olorunbe, Victoria Island, Lagos 101241, Lagos</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end space-x-2 mb-2">
                <img src="/dereinne-logo-icon.svg" alt="Dereinne Icon" className="h-6 w-6" />
                <div className="text-sm opacity-80">Dereinne®. Influencer marketing done well.</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
