"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { isAuthenticated } from "@/lib/auth"

export function ProtectedButton({ children }: { children: React.ReactNode }) {
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {
    setIsAuth(isAuthenticated())
  }, [])

  if (!isAuth) return null

  return <>{children}</>
}
