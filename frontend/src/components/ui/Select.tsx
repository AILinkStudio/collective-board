import type { SelectHTMLAttributes } from 'react'
import { FormField } from './FormField'

interface SelectProps
  extends Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    'id' | 'aria-invalid'
  > {
  id: string
  label: string
  options: readonly string[]
  hint?: string
  error?: string
}

export function Select({
  id,
  label,
  options,
  hint,
  error,
  className = '',
  ...props
}: SelectProps) {
  const describedBy = [
    hint && `${id}-hint`,
    error && `${id}-error`,
  ].filter(Boolean).join(' ') || undefined

  return (
    <FormField htmlFor={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${error ? 'border-red-700' : ''} ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FormField>
  )
}
