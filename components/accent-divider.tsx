export function AccentDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex flex-col gap-1 ${className}`}>
      <span className="h-3.5 w-full rounded-full bg-teal" />
      <span className="h-2.5 w-full rounded-full bg-neon-pink" />
      <span className="h-1.5 w-full rounded-full bg-neon-lime" />
    </div>
  )
}
