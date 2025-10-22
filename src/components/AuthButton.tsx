'use client'

import { useState } from 'react'

interface AuthButtonProps {
  onLogin: (email: string, password: string) => void
  onLogout: () => void
  isLoggedIn: boolean
  userEmail?: string
}

export default function AuthButton({ onLogin, onLogout, isLoggedIn, userEmail }: AuthButtonProps) {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email, password)
    setShowLoginModal(false)
    setEmail('')
    setPassword('')
  }

  if (isLoggedIn) {
    return (
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600">
          Welcome, {userEmail}
        </span>
        <button
          onClick={onLogout}
          className="btn-secondary text-sm"
        >
          Logout
        </button>
      </div>
    )
  }

  return (
    <>
      <button
        onClick={() => setShowLoginModal(true)}
        className="btn-primary text-sm"
      >
        Login / Register
      </button>

      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold text-islamic-green mb-6">Login to Trading Halal</h3>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-islamic-green focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button className="text-islamic-green hover:text-green-800 font-medium">
                  Register here
                </button>
              </p>
            </div>

            <div className="mt-4 p-4 bg-islamic-green/10 rounded-lg">
              <p className="text-xs text-islamic-green text-center">
                By logging in, you agree to our Islamic investment principles and terms of service.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}