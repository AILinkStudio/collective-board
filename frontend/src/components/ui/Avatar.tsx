interface AvatarProps {
  name: string
  className?: string
}

export function Avatar({ name, className = '' }: AvatarProps) {
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-800 shadow-sm ${className}`}
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  )
}
