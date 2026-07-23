export { AuthProvider, AuthRouteGate } from "@/features/auth/AuthProvider";
export { useAuth } from "@/features/auth/useAuth";
export {
  getCurrentSession,
  onAuthStateChange,
  sendPasswordReset,
  signInWithEmail,
  signOut,
  signUpWithEmail
} from "@/features/auth/authService";
