import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from '../lib/supabase'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(supabaseConfigError)
  const loadProfile = async (u) => {
    if (!u) { setProfile(null); return }
    const { data, error: profileError } = await supabase.from('profiles').select('*').eq('id', u.id).maybeSingle()
    if (profileError) setError(profileError.message)
    setProfile(data || { id: u.id, full_name: u.user_metadata?.full_name || u.email, role: u.user_metadata?.role || 'citizen' })
  }
  useEffect(() => {
    if (!supabase) { setLoading(false); return }
    supabase.auth.getSession().then(async ({ data }) => { setUser(data.session?.user || null); if (data.session?.user) await loadProfile(data.session.user); setLoading(false) })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
      if (session?.user) loadProfile(session.user); else setProfile(null)
      setLoading(false)
    })
    return () => subscription.unsubscribe()
  }, [])
  const signIn = async (email, password) => {
    const result = await supabase.auth.signInWithPassword({ email, password })
    if (!result.error && result.data.user) {
      const { data } = await supabase.from('profiles').select('*').eq('id', result.data.user.id).maybeSingle()
      const resolved = data || { id: result.data.user.id, full_name: result.data.user.user_metadata?.full_name || result.data.user.email, role: result.data.user.user_metadata?.role || 'citizen' }
      setProfile(resolved)
      return { ...result, profile: resolved }
    }
    return result
  }
  const signUp = async ({ email, password, full_name, role, phone, bar_license_no }) => {
    const { data, error: authError } = await supabase.auth.signUp({ email, password, options: { data: { full_name, role } } })
    if (authError) return { error: authError }
    if (!data.session) return { error: new Error('Your account was created. Please confirm your email, then sign in to finish setting up your profile.') }
    const { error: profileError } = await supabase.from('profiles').upsert({ id: data.user.id, full_name, role, phone: phone || null, bar_license_no: bar_license_no || null })
    if (profileError) return { error: profileError }
    setProfile({ id: data.user.id, full_name, role })
    return { data }
  }
  const signOut = () => supabase.auth.signOut()
  return <AuthContext.Provider value={{ user, profile, loading, error, setError, signIn, signUp, signOut }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
