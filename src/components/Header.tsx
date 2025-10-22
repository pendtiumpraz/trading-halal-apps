'use client'

import { useState } from 'react'
import AuthButton from './AuthButton'

interface HeaderProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  isLoggedIn: boolean
  userEmail?: string
  onLogin: (email: string, password: string) => void
  onLogout: () => void
}

export default function Header({ activeTab, setActiveTab, isLoggedIn, userEmail, onLogin, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'companies', label: 'Perusahaan Halal', icon: '🏢' },
    { id: 'indicators', label: 'Indikator Trading', icon: '📈' },
  ]

  return (
    <header className="bg-white shadow-lg border-b-4 border-islamic-green">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-islamic-green rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">TH</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-islamic-green">Trading Halal</h1>
              <p className="text-xs text-gray-600">Investasi Syariah Terpercaya</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-islamic-green text-white'
                    : 'text-gray-700 hover:bg-islamic-green/10'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Auth Button */}
          <div className="hidden md:block">
            <AuthButton
              onLogin={onLogin}
              onLogout={onLogout}
              isLoggedIn={isLoggedIn}
              userEmail={userEmail}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <div className="space-y-1">
              <div className="w-6 h-0.5 bg-gray-600"></div>
              <div className="w-6 h-0.5 bg-gray-600"></div>
              <div className="w-6 h-0.5 bg-gray-600"></div>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setIsMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-islamic-green text-white'
                    : 'text-gray-700 hover:bg-islamic-green/10'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
            
            {/* Mobile Auth Button */}
            <div className="mt-4 pt-4 border-t">
              <AuthButton
                onLogin={onLogin}
                onLogout={onLogout}
                isLoggedIn={isLoggedIn}
                userEmail={userEmail}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}