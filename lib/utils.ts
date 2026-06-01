import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function bandScoreColor(band: number): string {
  if (band >= 8) return 'text-emerald-500'
  if (band >= 7) return 'text-blue-500'
  if (band >= 6) return 'text-yellow-500'
  if (band >= 5) return 'text-orange-500'
  return 'text-red-500'
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
