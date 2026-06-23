import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  ArrowDown,
  Target,
  Users,
  Workflow,
  Settings,
  TrendingUp,
  ShieldCheck,
  Rocket,
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "7 Layer Strategy | Techno Gala Club",
  description:
    "Our signature methodology framework for comprehensive technology transformation.",
}

const layers = [
  {
    number: 1,
    title: "Discovery & Assessment",
    description:
      "We begin by deeply understanding your current state, business goals, and challenges. This foundational layer ensures we build on solid ground.",
    icon: <Target className="h-6 w-6" />,
    color: "neon-pink",
  },
  {
    number: 2,
    title: "Stakeholder Alignment",
    description:
      "Technology transformation succeeds when people are on board. We align all stakeholders around a shared vision and clear objectives.",
    icon: <Users className="h-6 w-6" />,
    color: "neon-cyan",
  },
  {
    number: 3,
    title: "Process Mapping",
    description:
      "We map existing workflows and identify optimization opportunities, creating a blueprint for how technology can enhance operations.",
    icon: <Workflow className="h-6 w-6" />,
    color: "neon-lime",
  },
  {
    number: 4,
    title: "Technology Selection",
    description:
      "With a clear understanding of needs, we evaluate and recommend the right technologies that fit your budget, timeline, and goals.",
    icon: <Settings className="h-6 w-6" />,
    color: "neon-pink",
  },
  {
    number: 5,
    title: "Implementation Strategy",
    description:
      "We develop a phased implementation plan that minimizes disruption while maximizing value delivery at each stage.",
    icon: <TrendingUp className="h-6 w-6" />,
    color: "neon-cyan",
  },
  {
    number: 6,
    title: "Security & Compliance",
    description:
      "Every layer is built with security and compliance in mind, ensuring your transformation meets industry standards and regulations.",
    icon: <ShieldCheck className="h-6 w-6" />,
    color: "neon-lime",
  },
  {
    number: 7,
    title: "Launch & Evolution",
    description:
      "We do not just launch and leave. We ensure successful adoption and establish frameworks for continuous improvement.",
    icon: <Rocket className="h-6 w-6" />,
    color: "neon-pink",
  },
]

export default function SevenLayerDipPage() {
  return (
    <div className="min-h-screen bg-teal">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-teal-dark/95 backdrop-blur-sm border-b border-teal-light/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-cream/80 hover:text-neon-cyan transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo-icon.jpg"
                alt="Techno Gala Club logo"
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="text-sm font-semibold text-cream">
                Techno Gala Club
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-neon-pink/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-neon-cyan/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-neon-pink/30 bg-neon-pink/10 px-4 py-1.5">
              <span className="text-sm font-medium text-neon-pink">
                Our Methodology
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-tight">
              The 7 Layer Strategy
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-cream/80 leading-relaxed">
              A comprehensive framework for technology transformation that
              ensures every aspect of your digital journey is thoughtfully
              planned and executed.
            </p>
          </div>
        </div>
      </section>

      {/* Layers Visual */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="space-y-0">
              {layers.map((layer, index) => (
                <div key={layer.number} className="flex flex-col">
                <div
                  className="relative flex gap-6 md:gap-10"
                >
                  {/* Layer Number */}
                  <div
                    className={`flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-2xl bg-${layer.color}/20 border border-${layer.color}/30 text-${layer.color} z-10`}
                    style={{
                      backgroundColor:
                        layer.color === "neon-pink"
                          ? "rgba(255, 45, 146, 0.2)"
                          : layer.color === "neon-cyan"
                          ? "rgba(0, 245, 255, 0.2)"
                          : "rgba(191, 255, 0, 0.2)",
                      borderColor:
                        layer.color === "neon-pink"
                          ? "rgba(255, 45, 146, 0.3)"
                          : layer.color === "neon-cyan"
                          ? "rgba(0, 245, 255, 0.3)"
                          : "rgba(191, 255, 0, 0.3)",
                      color:
                        layer.color === "neon-pink"
                          ? "#FF2D92"
                          : layer.color === "neon-cyan"
                          ? "#00F5FF"
                          : "#BFFF00",
                    }}
                  >
                    <span className="text-2xl font-bold">{layer.number}</span>
                  </div>

                  {/* Layer Content */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        style={{
                          color:
                            layer.color === "neon-pink"
                              ? "#FF2D92"
                              : layer.color === "neon-cyan"
                              ? "#00F5FF"
                              : "#BFFF00",
                        }}
                      >
                        {layer.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-cream">
                        {layer.title}
                      </h3>
                    </div>
                    <p className="text-cream/70 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </div>
                {/* Arrow connector — hidden after last item */}
                {index < layers.length - 1 && (
                  <div className="flex justify-start pl-5 py-1 hidden md:flex">
                    <ArrowDown className="h-5 w-5 text-cream/25" strokeWidth={1.5} />
                  </div>
                )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why This Approach */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Why the 7 Layer Strategy?
            </h2>
            <p className="mt-6 text-lg text-charcoal/70 leading-relaxed">
              Just like the beloved party snack, each layer builds on the last
              to create something greater than the sum of its parts. Our
              methodology ensures nothing is overlooked and every component
              works in harmony.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="p-6 rounded-xl bg-teal/5 border border-teal/10">
                <div className="text-3xl font-bold text-neon-pink mb-2">
                  Holistic
                </div>
                <p className="text-charcoal/70 text-sm">
                  Addresses technology, people, and process together
                </p>
              </div>
              <div className="p-6 rounded-xl bg-teal/5 border border-teal/10">
                <div className="text-3xl font-bold text-neon-cyan mb-2">
                  Proven
                </div>
                <p className="text-charcoal/70 text-sm">
                  Refined through dozens of successful transformations
                </p>
              </div>
              <div className="p-6 rounded-xl bg-teal/5 border border-teal/10">
                <div className="text-3xl font-bold text-neon-lime mb-2">
                  Flexible
                </div>
                <p className="text-charcoal/70 text-sm">
                  Adapts to your unique context and constraints
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-teal-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-cream">
            Ready to Start Your Transformation?
          </h2>
          <p className="mt-4 text-lg text-cream/70 max-w-2xl mx-auto">
            Let us show you how the 7 Layer Strategy methodology can work for your
            organization.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-neon-pink text-white hover:bg-neon-pink/90 shadow-lg shadow-neon-pink/25"
            >
              <Link href="/#contact">Get in Touch</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
            >
              <Link href="/#services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-dark border-t border-teal-light/20 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-cream/60">
              &copy; {new Date().getFullYear()} Techno Gala Club. All rights
              reserved.
            </p>
            <Link
              href="/"
              className="text-sm text-cream/60 hover:text-neon-cyan transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
