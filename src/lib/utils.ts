import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUSD(amount: number): string {
  return `US$${Math.round(amount).toLocaleString('en-US')}`
}

export function formatBDT(amountUsd: number, fxRate = 120): string {
  const bdt = Math.round(amountUsd * fxRate)
  return `৳${bdt.toLocaleString('en-US')}`
}

export function maskPII(input: string): string {
  return input
    // Emails
    .replace(/([a-zA-Z0-9._%+-])[a-zA-Z0-9._%+-]*(@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, '$1***$2')
    // Bangladesh & international phone numbers
    .replace(/(\+?880|0)1[3-9]\d{2}-?\d{6}/g, '+8801***-******')
    .replace(/(\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, '***-***-****')
    // 10, 13, or 17 digit National ID (NID) numbers
    .replace(/\b\d{10}\b|\b\d{13}\b|\b\d{17}\b/g, 'NID-****-REDACTED')
}

export function daysFromNow(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export function hoursUntil(isoDate: string | null): number | null {
  if (!isoDate) return null
  const diff = new Date(isoDate).getTime() - Date.now()
  return Math.round(diff / (1000 * 60 * 60))
}

export function daysUntil(isoDate: string | null): number | null {
  const hrs = hoursUntil(isoDate)
  if (hrs === null) return null
  return Math.ceil(hrs / 24)
}

export function formatShortDate(isoDate: string | null): string {
  if (!isoDate) return 'Missing'
  return new Date(isoDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateTime(isoDate: string): string {
  return new Date(isoDate).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function generateCorrelationId(prefix = 'corr'): string {
  const rand = Math.random().toString(36).slice(2, 8)
  const ts = Date.now().toString(36).slice(-5)
  return `${prefix}-${ts}-${rand}`
}

export function sanitizeText(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    .trim()
}
