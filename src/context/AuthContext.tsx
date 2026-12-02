import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { hashPassword, readStore, writeStore } from '../lib/utils'

export interface User {
  name: string
  email: string
  phone: string
  createdAt: string
}
interface StoredUser extends User {
  passwordHash: string
}

export interface OrderLine {
  productId: string
  name: string
  size: string
  qty: number
  price: number
}
export interface Order {
  id: string
  date: string
  email: string | null
  customer: { name: string; phone: string; city: string; address: string }
  lines: OrderLine[]
  subtotal: number
  discount: number
  shipping: number
  total: number
  payment: string
  status: 'قيد التجهيز' | 'تم الشحن' | 'تم التوصيل'
  points: number
}

interface AuthValue {
  user: User | null
  orders: Order[]
  allOrders: Order[]
  points: number
  login: (email: string, password: string) => Promise<string | null>
  register: (data: { name: string; email: string; phone: string; password: string }) => Promise<string | null>
  logout: () => void
  addOrder: (order: Order) => void
}

const AuthCtx = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStore('abaq-session', null))
  const [allOrders, setAllOrders] = useState<Order[]>(() => readStore('abaq-orders', []))

  useEffect(() => {
    writeStore('abaq-session', user)
  }, [user])
  useEffect(() => {
    writeStore('abaq-orders', allOrders)
  }, [allOrders])

  const orders = user ? allOrders.filter((o) => o.email === user.email) : []
  const points = orders.reduce((s, o) => s + o.points, 0)

  const value: AuthValue = {
    user,
    orders,
    allOrders,
    points,
    async login(email, password) {
      const users = readStore<StoredUser[]>('abaq-users', [])
      const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase())
      if (!found) return 'لا يوجد حساب مسجّل بهذا البريد الإلكتروني'
      if (found.passwordHash !== (await hashPassword(password))) return 'كلمة المرور غير صحيحة'
      setUser({ name: found.name, email: found.email, phone: found.phone, createdAt: found.createdAt })
      return null
    },
    async register({ name, email, phone, password }) {
      const users = readStore<StoredUser[]>('abaq-users', [])
      if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase()))
        return 'هذا البريد مسجّل مسبقاً، جرّب تسجيل الدخول'
      const newUser: User = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        createdAt: new Date().toISOString(),
      }
      writeStore('abaq-users', [...users, { ...newUser, passwordHash: await hashPassword(password) }])
      setUser(newUser)
      return null
    },
    logout: () => setUser(null),
    addOrder: (order) => setAllOrders((prev) => [order, ...prev]),
  }

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
