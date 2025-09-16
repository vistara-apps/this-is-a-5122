import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import Header from './components/Header'
import Home from './pages/Home'
import CreateCrowdsale from './pages/CreateCrowdsale'
import CrowdsaleDetails from './pages/CrowdsaleDetails'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateCrowdsale />} />
          <Route path="/crowdsale/:id" element={<CrowdsaleDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  )
}

export default App