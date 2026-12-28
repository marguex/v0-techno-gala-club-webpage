import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { ContactActions } from "@/components/contact-actions"
import { AccentDivider } from "@/components/accent-divider"
import { Button } from "@/components/ui/button"
import {
  Layers,
  BarChart3,
  Users,
  Linkedin,
  Timer,
  Compass,
} from "lucide-react"

const services = [
  {
    hidden: false,
    title: "AI Scaling Diagnostic",
    description:
      "A 2-week review of how your team uses AI, ending in a ranked plan, clear metrics and a roadmap.",
    price: "From $3,500",
    icon: <BarChart3 className="h-6 w-6" />,
    accentColor: "pink" as const,
  },
  {
    hidden: false,
    title: "Fractional Ops & Product Lead",
    description:
      "Hands-on leadership to run the plan: priorities, team coordination, AI rollout and change management.",
    price: "From $10,000/month",
    icon: <Users className="h-6 w-6" />,
    accentColor: "cyan" as const,
  },
  {
    hidden: false,
    title: "The 7 Layer Dip",
    description: "My method for scaling with AI, layer by layer.",
    href: "/7-layer-dip",
    icon: <Layers className="h-6 w-6" />,
    accentColor: "lime" as const,
  },
  {
    hidden: true,
    title: "TRY ME - Time Tracker for Contracts",
    description:
      "A vibe-coded tool to help manage time and goal prioritization across multiple key projects.",
    href: "https://billy-timer.vercel.app",
    icon: <Timer className="h-6 w-6" />,
    accentColor: "cyan" as const,
  },
  {
    hidden: true,
    title: "TRY ME - Strategic Planning Tool",
    description:
      "Dip into your next big break with this guided strategy planning tool that will guac your world and help you get to the meat of your problems.",
    href: "https://dip.technogala.club",
    icon: <Compass className="h-6 w-6" />,
    accentColor: "pink" as const,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero / Welcome Section */}
      <section
        id="welcome"
        className="relative min-h-screen flex items-center bg-teal-dark pt-16"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 h-64 w-64 rounded-full bg-neon-cyan/5 blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-neon-pink/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-4 py-1.5">
              <span className="text-sm font-medium text-neon-cyan">
                AI scaling for growing teams
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-tight text-balance">
              AI everywhere, but progress nowhere?{" "}
              <span className="text-neon-pink">Let&apos;s fix that.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-cream/80 leading-relaxed max-w-2xl">
              Operations and product leader for growing teams. I sort priorities,
              set the metrics, and get people using AI together, with compliance
              built in.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-neon-pink text-white hover:bg-neon-pink/90 shadow-lg shadow-neon-pink/25"
              >
                <a href="https://calendar.app.google/GzYZSZmY34RLR8FF7" target="_blank" rel="noopener noreferrer">
                  Book a free 30-minute call
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
              >
                <a href="/7-layer-dip">See how I work</a>
              </Button>
            </div>
          </div>
        </div>
        <AccentDivider className="absolute bottom-0 left-4 right-4 mx-auto max-w-7xl" />
      </section>

      {/* Tools & Services Section */}
      <section id="services" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Tools & Services
            </h2>
            <p className="mt-4 text-lg text-charcoal/70 max-w-2xl mx-auto">
              Two ways to work together, plus the method behind the work.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.filter((service) => !service.hidden).map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-teal-dark py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-cream">
                About Our Founder
              </h2>
              <p className="mt-6 text-lg text-cream/80 leading-relaxed">
                I&apos;m Marguex Gala, an operations and product leader who has spent the last 16 years building unique systems to make complicated things work simply, especially where innovation and compliance collide. My career journey has taken me through education, neuro-biochemistry, robotics, custom software orchestration, global life sciences innovation, and family business consulting. Through each new vertical, I ask the same thing - how can we do this better?
              </p>
              <p className="mt-4 text-lg text-cream/80 leading-relaxed">
                Now, I help mid-sized teams use AI with intent: aligning leadership with the company; building workflows people can actually follow; and getting &quot;the right people in the right seats&quot; so your team begins to use AI to augment their impact in a common direction, rather than using it to write you 40 page briefs that exacerbate your migraines.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-neon-cyan">12</div>
                  <div className="text-sm text-cream/60">Years in technology operations</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-pink">7</div>
                  <div className="text-sm text-cream/60"><span className="block whitespace-nowrap">Years driving</span>{" "}<span className="block whitespace-nowrap">Functional AI</span></div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-lime">4</div>
                  <div className="text-sm text-cream/60">Active Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-teal-light/20 border border-teal-light/30 flex items-center justify-center">
                <div className="text-center p-8">
                  <Image
                    src="/images/marguex-gala.png"
                    alt="Marguex Gala, founder of Techno Gala"
                    width={446}
                    height={446}
                    className="mx-auto mb-6 h-48 w-48 rounded-full ring-4 ring-neon-pink/40 sm:h-72 sm:w-72"
                  />
                  <p className="text-cream/80 text-lg font-medium">
                    Innovative solutions for modern challenges
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-xl bg-neon-cyan/20 -z-10" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-xl bg-neon-pink/10 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-teal-dark py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-cream">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg text-cream/80">
              Tell me what you&apos;re trying to change, where it&apos;s stuck, and what better would look like.
            </p>
            <div className="mt-12">
              <ContactActions />

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/marguex"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 flex items-center justify-center gap-4 rounded-xl border border-teal-light/30 p-4 transition-colors hover:border-neon-lime/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neon-lime/20 text-neon-lime group-hover:bg-neon-lime/30 transition-colors">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-cream/60">LinkedIn</div>
                  <div className="text-lg font-medium text-cream">
                    Connect with Marguex
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
