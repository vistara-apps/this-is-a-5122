import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Coins, Plus, BarChart3, Home } from 'lucide-react'

function Header() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/create', label: 'Create', icon: Plus },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  ]

  return (
    <header className="bg-surface border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-textPrimary">SolCrowdFi</h1>
              <p className="text-sm text-textSecondary">Fair Solana Crowdsales</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
            
            <div className="ml-2">
              <WalletMultiButton />
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header