"use client"

const AUTH_KEY = "scaffold_auth"
const AUTH_PASSWORD = "JesusIsKing"

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return sessionStorage.getItem(AUTH_KEY) === "true"
}

export function authenticate(password: string): boolean {
  if (password === AUTH_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, "true")
    return true
  }
  return false
}

export function logout(): void {
  sessionStorage.removeItem(AUTH_KEY)
}
