import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from '../data/products'
import { coupons, STORE } from '../data/content'
import { readStore, writeStore } from '../lib/utils'

export interface CartItem {
  productId: string
  size: string
  qty: number
}
export interface CartLine extends CartItem {
  product: Product
  price: number
}

interface CartValue {
  lines: CartLine[]
  count: number
  subtotal: number
  discount: number
  shipping: number
  total: number
  coupon: string | null
  add: (productId: string, size: string, qty?: number) => void
  setQty: (productId: string, size: string, qty: number) => void
  remove: (productId: string, size: string) => void
  clear: () => void
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void
}

const CartCtx = createContext<CartValue | null>(null)
const same = (a: CartItem, id: string, size: string) => a.productId === id && a.size === size

export function CartProvider({ children }: { children: ReactNode }) {
  // السلة تحفظ حالتها في المتصفح (localStorage) فلا تضيع عند إعادة تحميل الصفحة
  const [items, setItems] = useState<CartItem[]>(() => readStore('abaq-cart', []))
  const [coupon, setCoupon] = useState<string | null>(() => readStore('abaq-coupon', null))

  useEffect(() => {
    writeStore('abaq-cart', items)
  }, [items])
  useEffect(() => {
    writeStore('abaq-coupon', coupon)
  }, [coupon])

  const value = useMemo<CartValue>(() => {
    const lines: CartLine[] = items.flatMap((it) => {
      const product = getProduct(it.productId)
      const size = product?.sizes.find((s) => s.label === it.size)
      return product && size ? [{ ...it, product, price: size.price }] : []
    })
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
    const discount = coupon && coupons[coupon] ? Math.round((subtotal * coupons[coupon].percent) / 100) : 0
    const afterDiscount = subtotal - discount
    const shipping = lines.length === 0 || afterDiscount >= STORE.freeShippingFrom ? 0 : STORE.shippingFee

    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
      coupon,
      add: (productId, size, qty = 1) =>
        setItems((prev) =>
          prev.some((i) => same(i, productId, size))
            ? prev.map((i) => (same(i, productId, size) ? { ...i, qty: Math.min(i.qty + qty, 10) } : i))
            : [...prev, { productId, size, qty }],
        ),
      setQty: (productId, size, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((i) => !same(i, productId, size))
            : prev.map((i) => (same(i, productId, size) ? { ...i, qty: Math.min(qty, 10) } : i)),
        ),
      remove: (productId, size) => setItems((prev) => prev.filter((i) => !same(i, productId, size))),
      clear: () => {
        setItems([])
        setCoupon(null)
      },
      applyCoupon: (code) => {
        const c = code.trim().toUpperCase()
        if (!coupons[c]) return false
        setCoupon(c)
        return true
      },
      removeCoupon: () => setCoupon(null),
    }
  }, [items, coupon])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
