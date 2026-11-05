"use client"

import { useState } from "react"
import { Mail, Phone } from "lucide-react"

const contactDetails = [
  {
    label: "Phone",
    value: "(503) 597-8879",
    copyValue: "+15035978879",
    icon: Phone,
    accent: "cyan",
  },
  {
    label: "Email",
    value: "hello@technogala.club",
    copyValue: "hello@technogala.club",
    icon: Mail,
    accent: "pink",
  },
] as const

export function ContactActions() {
  const [copied, setCopied] = useState<string | null>(null)

  async function copyContact(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      window.setTimeout(() => setCopied(null), 2200)
    } catch {
      setCopied(null)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {contactDetails.map(({ label, value, copyValue, icon: Icon, accent }) => {
        const accentClasses =
          accent === "cyan"
            ? "hover:border-neon-cyan/50 bg-neon-cyan/20 text-neon-cyan group-hover:bg-neon-cyan/30"
            : "hover:border-neon-pink/50 bg-neon-pink/20 text-neon-pink group-hover:bg-neon-pink/30"

        const content = (
          <>
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg transition-colors ${accentClasses.split(" ").filter((className) => !className.startsWith("hover:border")).join(" ")}`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-sm text-cream/60">{label}</div>
              <div className="text-lg font-medium text-cream break-all sm:break-normal">
                {copied === label ? "Copied" : value}
              </div>
            </div>
          </>
        )

        const className = `group flex items-center justify-center gap-4 rounded-xl border border-teal-light/30 p-4 text-left transition-colors ${accentClasses.split(" ").find((className) => className.startsWith("hover:border"))}`

        return label === "Email" ? (
          <a
            key={label}
            href={`mailto:${copyValue}`}
            className={className}
            aria-label={`Email ${value}`}
          >
            {content}
          </a>
        ) : (
          <button
            key={label}
            type="button"
            onClick={() => copyContact(label, copyValue)}
            className={className}
            aria-label={`Copy ${label.toLowerCase()} ${value}`}
          >
            {content}
          </button>
        )
      })}
    </div>
  )
}
