import React, { useEffect, useMemo, useState } from "react"
import type { Session, User } from "@supabase/supabase-js"
import { supabase } from "./supabaseClient"
import { AuthContext } from "./AuthContext"
import type { AuthContextValue, AuthUser } from "./types"

function mapUser(u: User | null): AuthUser | null {
  if (!u) return null
  const email = u.email ?? null
  const emailVerified = Boolean((u as any).email_confirmed_at)
  return { id: u.id, email, emailVerified }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    let alive = true

    ;(async () => {
      const { data } = await supabase.auth.getSession()
      if (!alive) return
      setSession(data.session ?? null)
      setUser(mapUser(data.session?.user ?? null))
      setIsLoading(false)
    })()

    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setUser(mapUser(newSession?.user ?? null))
      setIsLoading(false)
    })

    return () => {
      alive = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),

      async getAccessToken() {
        if (session?.access_token) return session.access_token
        const { data, error } = await supabase.auth.getSession()
        if (error) return null
        return data.session?.access_token ?? null
      },

      async loginWithGoogle() {
        // hangi /:lang içinde tetiklendiyse, o lang ile /account’a dön
        const redirectTo =
          window.location.origin + window.location.pathname.replace(/\/(login|signup|verify-email|forgot-password|reset-password).*$/, "/account")

        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo },
        })
        if (error) throw error
      },

      async loginWithGithub() {
        const redirectTo =
          window.location.origin + window.location.pathname.replace(/\/(login|signup|verify-email|forgot-password|reset-password).*$/, "/account")

        const { error } = await supabase.auth.signInWithOAuth({
          provider: "github",
          options: { redirectTo },
        })
        if (error) throw error
      },

      async signupWithEmail(email: string, password: string) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        })
        if (error) throw error
      },

      async loginWithEmail(email: string, password: string) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      },

      async logout() {
        const { error } = await supabase.auth.signOut()
        if (error) throw error
      },

      async resendVerification(email: string) {
        const anyAuth: any = supabase.auth as any
        if (typeof anyAuth.resend === "function") {
          const { error } = await anyAuth.resend({ type: "signup", email })
          if (error) throw error
          return
        }
        throw new Error("supabase.auth.resend not available. Update @supabase/supabase-js.")
      },
      
      async sendPasswordResetEmail(email: string) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/${(window.location.pathname.split("/")[1] === "tr" ? "tr" : "en")}/reset-password`,
        })
        if (error) throw error
      },

      async updatePassword(newPassword: string) {
        const { error } = await supabase.auth.updateUser({ password: newPassword })
        if (error) throw error
      },

    }),
    [user, isLoading, session]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}