import React from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Plus, TrendingUp, Shield, Users, ArrowRight } from 'lucide-react'
import useCrowdsaleStore from '../store/crowdsaleStore'
import CrowdsaleCard from '../components/CrowdsaleCard'

function Home() {
  const { connected } = useWallet()
  const { crowdsales } = useCrowdsaleStore()

  const features = [
    {
      icon: Shield,
      title: 'Automated Security',
      description: 'Smart contracts handle contributions and refunds automatically'
    },
    {
      icon: Users,
      title: 'Fair Distribution',
      description: 'On-chain holder scoring ensures equitable token allocation'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Analytics',
      description: 'Live dashboard with progress tracking and leaderboards'
    }
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Fair Solana Crowdsales
          </h1>
          <p className="text-lg sm:text-xl text-textSecondary max-w-2xl mx-auto">
            Launch capped crowdsales with on-chain holder scoring for equitable token distribution
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {connected ? (
            <Link
              to="/create"
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Create Crowdsale
            </Link>
          ) : (
            <p className="text-textSecondary">Connect your wallet to get started</p>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary">{feature.title}</h3>
            </div>
            <p className="text-textSecondary">{feature.description}</p>
          </div>
        ))}
      </section>

      {/* Active Crowdsales */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-textPrimary">Active Crowdsales</h2>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-primary hover:text-purple-400 transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {crowdsales.filter(sale => sale.saleStatus === 'open').map(crowdsale => (
            <CrowdsaleCard key={crowdsale.id} crowdsale={crowdsale} />
          ))}
        </div>

        {crowdsales.filter(sale => sale.saleStatus === 'open').length === 0 && (
          <div className="text-center py-12">
            <p className="text-textSecondary">No active crowdsales at the moment</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home