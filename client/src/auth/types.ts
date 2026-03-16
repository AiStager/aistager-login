export type AuthUser = {
  id: string
  email: string | null
  emailVerified: boolean
}

export type AuthContextValue = {
  user: AuthUser | null
  isLoading: boolean
  isAuthenticated: boolean
  getAccessToken(): Promise<string | null>
  loginWithGoogle(): Promise<void>
  loginWithGithub(): Promise<void>
  signupWithEmail(email: string, password: string): Promise<void>
  loginWithEmail(email: string, password: string): Promise<void>
  logout(): Promise<void>
  resendVerification(email: string): Promise<void>
  sendPasswordResetEmail(email: string): Promise<void>
  updatePassword(newPassword: string): Promise<void>
}