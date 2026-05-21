'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogoIcon } from '@/components/shared/Icons'
import Button from '@/components/shared/Button'
import TextInput from '@/components/shared/TextInput'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      if (email === 'admin@aiteam.my' && password === 'admin123') {
        localStorage.setItem('adminLoggedIn', 'true')
        router.push('/admin')
      } else {
        setError('Invalid credentials. Try admin@aiteam.my / admin123')
        setLoading(false)
      }
    }, 600)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        padding: 24,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 380,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: 36,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <LogoIcon size={40} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--text)' }}>Admin Login</div>
            <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 4 }}>AI Team Stats Dashboard</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TextInput
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="admin@aiteam.my"
          />
          <TextInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
          />

          {error && (
            <div style={{ background: 'var(--accent-soft)', border: '1px solid rgba(255,45,85,0.25)', borderRadius: 8, padding: '10px 14px', fontSize: 12.5, color: 'var(--accent)' }}>
              {error}
            </div>
          )}

          <Button variant="primary" size="md" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <div style={{ marginTop: 20, padding: '14px', background: 'var(--surface-2)', borderRadius: 8, fontSize: 12, color: 'var(--text-faint)' }}>
          <strong style={{ color: 'var(--text-muted)' }}>Demo credentials:</strong><br />
          Email: admin@aiteam.my<br />
          Password: admin123
        </div>
      </div>
    </div>
  )
}
