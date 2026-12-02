import { useEffect } from 'react'

export const formatPrice = (n: number) => `${Math.round(n).toLocaleString('en-US')} ر.س`

export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStore(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* التخزين غير متاح — نتجاهل */
  }
}

/** تشفير كلمة المرور بخوارزمية SHA-256 قبل حفظها (لا تُحفظ كلمة المرور كنص صريح) */
export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`abaq::${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/** تحسين محركات البحث: عنوان ووصف مختلف لكل صفحة */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | عَبَق`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])
}

/** يفتح مساعد عبق الذكي ويبدأ رحلة اختيار العطر */
export const openFinder = () => window.dispatchEvent(new Event('abaq:open-finder'))

export const cn =(...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
