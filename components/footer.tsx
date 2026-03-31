import Link from "next/link"
import Image from "next/image"
import { Linkedin, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-teal-dark border-t border-teal-light/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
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
            <p className="text-xs text-cream/60">
              &copy; {new Date().getFullYear()} Techno Gala Club. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="#services"
              className="text-sm text-cream/70 hover:text-neon-cyan transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-sm text-cream/70 hover:text-neon-cyan transition-colors"
            >
              About
            </a>
            <a
              href="#events"
              className="text-sm text-cream/70 hover:text-neon-cyan transition-colors"
            >
              Events
            </a>
            <a
              href="#contact"
              className="text-sm text-cream/70 hover:text-neon-cyan transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-cream/60 hover:text-neon-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-cream/60 hover:text-neon-cyan transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="mailto:hello@technogalaclub.com"
              className="text-cream/60 hover:text-neon-cyan transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Back to top */}
        <div className="mt-8 text-center">
          <a
            href="#welcome"
            className="inline-flex items-center gap-2 text-xs text-cream/50 hover:text-neon-cyan transition-colors"
          >
            Back to top
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
