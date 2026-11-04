import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ServiceCardProps {
  title: string
  description: string
  href?: string
  icon: React.ReactNode
  price?: string
  isExternal?: boolean
  accentColor?: "pink" | "cyan" | "lime"
}

export function ServiceCard({
  title,
  description,
  href,
  icon,
  price,
  isExternal = false,
  accentColor = "cyan",
}: ServiceCardProps) {
  const accentClasses = {
    pink: "group-hover:text-neon-pink group-hover:border-neon-pink/30",
    cyan: "group-hover:text-neon-cyan group-hover:border-neon-cyan/30",
    lime: "group-hover:text-neon-lime group-hover:border-neon-lime/30",
  }

  const iconBgClasses = {
    pink: "bg-neon-pink/10 text-neon-pink",
    cyan: "bg-neon-cyan/10 text-neon-cyan",
    lime: "bg-neon-lime/10 text-neon-lime",
  }

  const cardContent = (
      <Card
        className={`h-full border-charcoal/10 bg-cream transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${accentClasses[accentColor]}`}
      >
        <CardContent className="p-6">
          <div
            className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${iconBgClasses[accentColor]}`}
          >
            {icon}
          </div>
          <h3 className="mb-2 text-lg font-semibold text-charcoal">{title}</h3>
          <p className="mb-4 text-sm text-charcoal/70 leading-relaxed">
            {description}
          </p>
          {price ? (
            <div className="text-sm font-semibold text-teal">{price}</div>
          ) : null}
          {href ? (
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-teal group-hover:text-neon-pink transition-colors">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          ) : null}
        </CardContent>
      </Card>
    )

  if (!href) return <div className="group block">{cardContent}</div>

  return isExternal ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
      {cardContent}
    </a>
  ) : (
    <Link href={href} className="group block">
      {cardContent}
    </Link>
  )
}
