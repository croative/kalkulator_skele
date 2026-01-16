"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Key, Sparkles, LogOut, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { authenticate, isAuthenticated, logout } from "@/lib/auth"

export default function JesusPage() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    setIsLoggedIn(isAuthenticated())
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (authenticate(password)) {
      setIsLoggedIn(true)
      //router.push("/projects")
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => {
        setShaking(false)
        setError(false)
      }, 500)
      setPassword("")
    }
  }

  const handleLogout = () => {
    logout()
    setIsLoggedIn(false)
    setPassword("")
  }

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="border-4 border-primary max-w-md w-full">
          <CardHeader className="bg-primary text-center space-y-4 py-8">
            <div className="flex justify-center">
              <div className="bg-background p-4">
                <CheckCircle className="h-12 w-12 text-primary" />
              </div>
            </div>
            <CardTitle className="font-mono text-2xl uppercase text-primary-foreground">✨ Access Granted</CardTitle>
            <p className="font-mono text-sm text-primary-foreground/80">You have unlocked the sacred features</p>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="font-mono text-sm text-muted-foreground">
                You are now authenticated and can create/edit projects
              </p>
              <div className="flex items-center justify-center gap-2 text-sm font-mono text-primary">
                <Sparkles className="h-4 w-4" />
                <span>Divine powers activated</span>
                <Sparkles className="h-4 w-4" />
              </div>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full h-12 border-2 border-border font-mono font-bold uppercase bg-transparent"
            >
              <LogOut className="mr-2 h-5 w-5" />
              Logout
            </Button>

            <Button
              onClick={() => router.push("/projects")}
              className="w-full h-12 bg-primary text-primary-foreground border-2 border-primary font-mono font-bold uppercase"
            >
              Go to Projects
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className={`border-4 border-accent max-w-md w-full ${shaking ? "animate-shake" : ""}`}>
        <CardHeader className="bg-accent text-center space-y-4 py-8">
          <div className="flex justify-center">
            <div className="bg-background p-4 animate-pulse">
              <Key className="h-12 w-12 text-accent" />
            </div>
          </div>
          <CardTitle className="font-mono text-2xl uppercase text-accent-foreground">🎁 Golden Chest</CardTitle>
          <p className="font-mono text-sm text-accent-foreground/80">
            Enter the sacred key to unlock hidden features and mystical powers
          </p>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="flex items-center gap-2 text-sm font-mono text-primary">
            <Sparkles className="h-4 w-4 animate-spin" />
            <span>Divine authentication required</span>
            <Sparkles className="h-4 w-4 animate-spin" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-bold uppercase text-muted-foreground">Sacred Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the divine key..."
                className={`h-12 border-2 ${error ? "border-destructive" : "border-border"} bg-background text-foreground font-mono text-center text-lg`}
                autoFocus
              />
              {error && (
                <p className="text-xs font-mono text-destructive text-center">❌ The spirits reject your offering</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-accent text-accent-foreground border-2 border-accent font-mono font-bold uppercase hover:bg-accent/90"
            >
              <Key className="mr-2 h-5 w-5" />
              Unlock Golden Chest
            </Button>
          </form>

          <div className="text-center text-xs font-mono text-muted-foreground/60">
            <p>💡 Hint: He saves</p>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  )
}
