import React from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { BarChart3, Coins, TrendingUp, Users, DollarSign, Calendar } from 'lucide-react'
import useCrowdsaleStore from '../store/crowdsaleStore'
import CrowdsaleCard from '../components/CrowdsaleCard'

function Dashboard() {
  const { connected, publicKey } = useWallet()
  const { crowdsales } = useCrowdsaleStore()

  if (!connected) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <div className="bg-surface rounded-xl p-8 shadow-card">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Connect Your Wallet</h2>
          <p className="text-textSecondary mb-6">
            Connect your wallet to view your dashboard and crowdsale analytics
          </p>
          <WalletMultiButton />
        </div>
      </div>
    )
  }

  // Filter crowdsales created by the connected wallet
  const userCrowdsales = crowdsales.filter(
    crowdsale => crowdsale.creatorWallet === publicKey?.toString()
  )

  // Calculate aggregate stats
  const totalRaised = userCrowdsales.reduce((sum, sale) => sum + sale.currentRaisedSol, 0)
  const activeSales = userCrowdsales.filter(sale => sale.saleStatus === 'open').length
  const totalContributors = userCrowdsales.reduce(
    (sum, sale) => sum + (sale.contributions?.length || 0), 0
  )

  const stats = [
    {
      icon: DollarSign,
      label: 'Total Raised',
      value: `${totalRaised.toFixed(2)} SOL`,
      change: '+12.5%',
      positive: true
    },
    {
      icon: BarChart3,
      label: 'Active Sales',
      value: activeSales.toString(),
      change: activeSales > 0 ? 'Live' : 'None',
      positive: activeSales > 0
    },
    {
      icon: Users,
      label: 'Total Contributors',
      value: totalContributors.toString(),
      change: '+8.2%',
      positive: true
    },
    {
      icon: Coins,
      label: 'Crowdsales Created',
      value: userCrowdsales.length.toString(),
      change: 'All time',
      positive: true
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-textPrimary">Dashboard</h1>
          <p className="text-textSecondary">
            Monitor your crowdsales and track performance metrics
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-textSecondary">Connected Wallet</p>
          <p className="font-mono text-sm text-textPrimary">
            {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.positive 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-textPrimary mb-1">{stat.value}</p>
              <p className="text-sm text-textSecondary">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Your Crowdsales */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-textPrimary">Your Crowdsales</h2>
          {userCrowdsales.length > 0 && (
            <div className="text-sm text-textSecondary">
              {userCrowdsales.length} total
            </div>
          )}
        </div>

        {userCrowdsales.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {userCrowdsales.map(crowdsale => (
              <CrowdsaleCard key={crowdsale.id} crowdsale={crowdsale} />
            ))}
          </div>
        ) : (
          <div className="bg-surface rounded-xl p-12 text-center shadow-card">
            <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Coins className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-textPrimary mb-2">No Crowdsales Yet</h3>
            <p className="text-textSecondary mb-6">
              You haven't created any crowdsales yet. Get started by launching your first token sale.
            </p>
            <a
              href="/create"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              <Coins className="w-5 h-5" />
              Create Crowdsale
            </a>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <h2 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Recent Activity
        </h2>
        
        <div className="space-y-3">
          {userCrowdsales.length > 0 ? (
            userCrowdsales.slice(0, 5).map((crowdsale, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Coins className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-textPrimary">
                      {crowdsale.tokenName} ({crowdsale.tokenSymbol})
                    </p>
                    <p className="text-xs text-textSecondary">
                      {crowdsale.contributions?.length || 0} contributions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-textPrimary">
                    {crowdsale.currentRaisedSol} SOL
                  </p>
                  <p className="text-xs text-textSecondary">
                    {((crowdsale.currentRaisedSol / crowdsale.hardCapSol) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-textSecondary text-center py-4">No activity yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard