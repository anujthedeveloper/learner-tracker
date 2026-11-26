import { useEffect, useState } from 'react'
import { supabase, configured } from './supabase.js'
import AuthPage from './AuthPage.jsx'
import Tracker from './Tracker.jsx'

function Message({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-center text-slate-300">
      <div className="max-w-md">{children}</div>
    </div>
  )
}

export default function App() {
  const [session, setSession] = useState(undefined) // undefined = still checking

  useEffect(() => {
    if (!configured) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  if (!configured) {
    return (
      <Message>
        <h1 className="text-xl font-bold text-white">Almost there</h1>
        <p className="mt-2">
          The Supabase settings are missing. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel
          (Settings → Environment Variables), then redeploy.
        </p>
      </Message>
    )
  }
  if (session === undefined) return <Message>Loading…</Message>
  if (!session) return <AuthPage />
  return <Tracker user={session.user} />
}
