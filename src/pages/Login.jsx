import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslation } from 'react-i18next'
import useAuth from '../hooks/useAuth'

const schema = z.object({ email: z.string().email(), password: z.string().min(8) })

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  async function submit({ email, password }) {
    setSubmitting(true)
    try { await login(email, password); navigate('/dashboard', { replace: true }) }
    catch (error) { setError('root', { message: error.response?.data?.message || error.message || 'Login failed.' }) }
    finally { setSubmitting(false) }
  }

  if (loading) return <p>Loading...</p>
  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  return <main className="auth-card"><h1>Build Bright University</h1><p>Multi-Campus CMS Login</p><form onSubmit={handleSubmit(submit)}>
    <label>{t('email')}<input type="email" autoComplete="username" {...register('email')} />{errors.email && <small className="text-red-600">Enter a valid email.</small>}</label>
    <label>{t('password')}<input type="password" autoComplete="current-password" {...register('password')} />{errors.password && <small className="text-red-600">Password must be at least 8 characters.</small>}</label>
    {errors.root && <p className="error">{errors.root.message}</p>}<button type="submit" disabled={submitting}>{submitting ? 'Signing in...' : t('signIn')}</button>
  </form></main>
}
