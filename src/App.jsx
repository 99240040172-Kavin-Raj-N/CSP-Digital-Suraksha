
import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import { useTranslation } from 'react-i18next'

import { AuthProvider, useAuth } from './context/AuthContext'
import { ProgressProvider } from './context/ProgressContext'
import { supabase } from './lib/supabase'

import Shell from './components/Shell'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Mission from './pages/Mission'
import PreTest from './pages/PreTest'
import ScamLab from './pages/ScamLab'
import HelpCenter from './pages/HelpCenter'
import MessageCheck from './pages/MessageCheck'
import PostTest from './pages/PostTest'

function RequireAuth() {

  const { user, loading } = useAuth()

  if (loading) return <p className="center-msg">Loading…</p>
  if (!user) return <Navigate to="/login" replace />

  return <Outlet />
}

function PreTestGate() {
  const { user } = useAuth()
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let live = true

    async function checkPreTest() {
      const { data, error } = await supabase
        .from('assessment_results')
        .select('id')
        .eq('user_id', user.id)
        .eq('assessment_type', 'pre')
        .maybeSingle()

      if (!live) return

      if (error) {
        setStatus('error')
      } else {
        setStatus(data ? 'completed' : 'pending')
      }
    }

    checkPreTest()

    return () => {
      live = false
    }
  }, [user.id])

  if (status === 'loading') {
    return <p className="center-msg">Checking your onboarding…</p>
  }

  if (status === 'error') {
    return (
      <p className="center-msg" role="alert">
        We could not check your pre-test status. Please refresh the page.
      </p>
    )
  }

  if (status === 'pending') {
    return <Navigate to="/pre-test" replace />
  }

  return <Outlet />
}

function ProtectedApp() {
  return (
    <ProgressProvider>
      <Shell>
        <Outlet />
      </Shell>
    </ProgressProvider>
  )
}

export default function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith('ta')
      ? 'ta'
      : 'en'
  }, [i18n.language])

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Auth />} />

          <Route element={<RequireAuth />}>
            <Route path="/pre-test" element={<PreTest />} />

            <Route element={<PreTestGate />}>
              <Route element={<ProtectedApp />}>
                <Route path="/" element={<Home />} />

                {/* Post-test assessment */}
                <Route path="/post-test" element={<PostTest />} />

                <Route path="/mission/:id" element={<Mission />} />
                <Route path="/scam-lab" element={<ScamLab />} />
                <Route path="/help" element={<HelpCenter />} />
                <Route path="/message-check" element={<MessageCheck />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
