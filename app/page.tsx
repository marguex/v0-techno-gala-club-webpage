import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Layers,
  Map,
  Shield,
  BarChart3,
  Code2,
  Lightbulb,
  Calendar,
  MapPin,
  Clock,
  Phone,
  Mail,
  Linkedin,
  ArrowRight,
} from "lucide-react"

const services = [
  {
    title: "7 Layer Strategy",
    description:
      "Our signature methodology framework for comprehensive technology transformation.",
    href: "/strategic-process",
    icon: <Layers className="h-6 w-6" />,
    isExternal: false,
    accentColor: "pink" as const,
  },
  {
    title: "Strategic Planning",
    description:
      "As with many things, this is easier said than done. Click to use our free guidance tool, then send us your results to guarantee traction.",
    href: "/strategic-process",
    icon: <Map className="h-6 w-6" />,
    isExternal: false,
    accentColor: "cyan" as const,
  },
  {
    title: "Cybersecurity",
    description:
      "Protect your digital assets with enterprise-grade security solutions.",
    href: "#",
    icon: <Shield className="h-6 w-6" />,
    isExternal: true,
    accentColor: "lime" as const,
  },
  {
    title: "Data Analytics",
    description:
      "Turn your data into actionable insights that drive business growth.",
    href: "#",
    icon: <BarChart3 className="h-6 w-6" />,
    isExternal: true,
    accentColor: "cyan" as const,
  },
  {
    title: "Custom Development",
    description:
      "Bespoke software solutions tailored to your unique business needs.",
    href: "#",
    icon: <Code2 className="h-6 w-6" />,
    isExternal: true,
    accentColor: "pink" as const,
  },
  {
    title: "Innovation Consulting",
    description:
      "Stay ahead of the curve with forward-thinking technology strategies.",
    href: "#",
    icon: <Lightbulb className="h-6 w-6" />,
    isExternal: true,
    accentColor: "lime" as const,
  },
]

const events = [
  {
    title: "Tech Transformation Workshop",
    date: "April 15, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "Virtual Event",
    description:
      "An interactive workshop on implementing digital transformation strategies.",
  },
  {
    title: "Cybersecurity Summit",
    date: "May 8, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "San Francisco, CA",
    description:
      "Join industry leaders to discuss the latest in cybersecurity trends and best practices.",
  },
  {
    title: "Cloud Innovation Day",
    date: "June 22, 2026",
    time: "1:00 PM - 6:00 PM",
    location: "Virtual Event",
    description:
      "Discover cutting-edge cloud technologies and their practical applications.",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero / Welcome Section */}
      <section
        id="welcome"
        className="relative min-h-screen flex items-center bg-teal pt-16"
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
                Technology Consultation
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-tight text-balance">
              Navigate the Future of{" "}
              <span className="text-neon-pink">Technology</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-cream/80 leading-relaxed max-w-2xl">
              Techno Gala Club is your trusted partner in digital
              transformation. We help businesses harness the power of technology
              to innovate, grow, and thrive.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-neon-pink text-white hover:bg-neon-pink/90 shadow-lg shadow-neon-pink/25"
              >
                <a href="#services">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream"
              >
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Services Section */}
      <section id="services" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Tools & Services
            </h2>
            <p className="mt-4 text-lg text-charcoal/70 max-w-2xl mx-auto">
              From strategic consulting to hands-on implementation, we offer
              comprehensive technology solutions.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-teal py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-cream">
                About Us
              </h2>
              <p className="mt-6 text-lg text-cream/80 leading-relaxed">
                At Techno Gala Club, we believe technology should empower, not
                overwhelm. Founded with a passion for bridging the gap between
                complex tech and real-world business needs, we bring decades of
                combined experience to every engagement.
              </p>
              <p className="mt-4 text-lg text-cream/80 leading-relaxed">
                Our team of experts specializes in translating technical
                possibilities into tangible business outcomes. We are not just
                consultants; we are partners invested in your success.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-neon-cyan">50+</div>
                  <div className="text-sm text-cream/60">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-pink">10+</div>
                  <div className="text-sm text-cream/60">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neon-lime">100%</div>
                  <div className="text-sm text-cream/60">Client Focused</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-teal-light/20 border border-teal-light/30 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-neon-pink/20 mb-6">
                    <Layers className="h-10 w-10 text-neon-pink" />
                  </div>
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

      {/* Events Section */}
      <section id="events" className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Upcoming Events
            </h2>
            <p className="mt-4 text-lg text-charcoal/70 max-w-2xl mx-auto">
              Join us for workshops, summits, and networking opportunities.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Card
                key={event.title}
                className="border-charcoal/10 bg-white hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex items-center rounded-full bg-teal/10 px-3 py-1">
                    <Calendar className="h-4 w-4 text-teal mr-2" />
                    <span className="text-sm font-medium text-teal">
                      {event.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-charcoal mb-2">
                    {event.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm mb-4 leading-relaxed">
                    {event.description}
                  </p>
                  <div className="flex flex-col gap-2 text-sm text-charcoal/60">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-teal py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-cream">
              Get in Touch
            </h2>
            <p className="mt-4 text-lg text-cream/80">
              Ready to transform your business? We would love to hear from you.
            </p>
            <div className="mt-12 flex flex-col gap-6">
              {/* Phone */}
              <a
                href="tel:+15551234567"
                className="group flex items-center justify-center gap-4 p-4 rounded-xl border border-teal-light/30 hover:border-neon-cyan/50 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neon-cyan/20 text-neon-cyan group-hover:bg-neon-cyan/30 transition-colors">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-cream/60">Phone</div>
                  <div className="text-lg font-medium text-cream">
                    +1 (555) 123-4567
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@technogalaclub.com"
                className="group flex items-center justify-center gap-4 p-4 rounded-xl border border-teal-light/30 hover:border-neon-pink/50 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neon-pink/20 text-neon-pink group-hover:bg-neon-pink/30 transition-colors">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-cream/60">Email</div>
                  <div className="text-lg font-medium text-cream">
                    hello@technogalaclub.com
                  </div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/marguex"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-4 p-4 rounded-xl border border-teal-light/30 hover:border-neon-lime/50 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neon-lime/20 text-neon-lime group-hover:bg-neon-lime/30 transition-colors">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <div className="text-sm text-cream/60">LinkedIn</div>
                  <div className="text-lg font-medium text-cream">
                    Connect with us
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
