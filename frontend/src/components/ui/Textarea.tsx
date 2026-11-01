import type { TextareaHTMLAttributes } from 'react'
import { FormField } from './FormField'

interface TextareaProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    'id' | 'aria-invalid'
  > {
  id: string
  label: string
  hint?: string
  error?: string
}

export function Textarea({
  id,
  label,
  hint,
  error,
  className = '',
  ...props
}: TextareaProps) {
  const describedBy = [
    hint && `${id}-hint`,
    error && `${id}-error`,
  ].filter(Boolean).join(' ') || undefined

  return (
    <FormField htmlFor={id} label={label} hint={hint} error={error}>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-500 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20 ${error ? 'border-red-700' : ''} ${className}`}
        {...props}
      />
    </FormField>
  )
}
