import type { ReactNode } from 'react'

interface StatusBadgeProps {
  children: ReactNode
  className?: string
}

export function StatusBadge({ children, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  )
}
