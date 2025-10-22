'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Dashboard from '@/components/Dashboard'
import HalalCompanyList from '@/components/HalalCompanyList'
import TradingIndicators from '@/components/TradingIndicators'
import IslamicFooter from '@/components/IslamicFooter'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [marketData, setMarketData] = useState<any[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState<string>('')

  useEffect(() => {
    // Simulate real-time market data
    const interval = setInterval(() => {
      setMarketData(prev => 
        prev.map(stock => ({
          ...stock,
          price: stock.price + (Math.random() - 0.5) * 2,
          change: ((Math.random() - 0.5) * 5).toFixed(2),
          volume: Math.floor(Math.random() * 1000000)
        }))
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const handleLogin = (email: string, password: string) => {
    // Simple authentication logic (in real app, this would be an API call)
    if (email && password) {
      setIsLoggedIn(true)
      setUserEmail(email)
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userEmail', email)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserEmail('')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userEmail')
  }

  useEffect(() => {
    // Check for existing session on mount
    const savedIsLoggedIn = localStorage.getItem('isLoggedIn')
    const savedUserEmail = localStorage.getItem('userEmail')
    if (savedIsLoggedIn === 'true' && savedUserEmail) {
      setIsLoggedIn(true)
      setUserEmail(savedUserEmail)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard marketData={marketData} />}
        {activeTab === 'companies' && <HalalCompanyList />}
        {activeTab === 'indicators' && <TradingIndicators />}
      </main>

      <IslamicFooter />
    </div>
  )
}