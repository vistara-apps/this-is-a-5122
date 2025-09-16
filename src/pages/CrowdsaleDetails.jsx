import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Calendar, Target, TrendingUp, Users, Coins, Clock, Star } from 'lucide-react'
import useCrowdsaleStore from '../store/crowdsaleStore'
import ProgressBar from '../components/ProgressBar'
import ContributionModal from '../components/ContributionModal'
import LeaderboardTable from '../components/LeaderboardTable'

function CrowdsaleDetails() {
  const { id } = useParams()
  const { connected, publicKey } = useWallet()
  const { getCrowdsale, getWalletScore, calculateWalletScore } = useCrowdsaleStore()
  
  const [showContributeModal, setShowContributeModal] = useState(false)
  const [userScore, setUserScore] = useState(0)
  
  const crowdsale = getCrowdsale(id)

  useEffect(() => {
    if (connected && publicKey) {
      const existingScore = getWalletScore(publicKey.toString())
      if (existingScore) {
        setUserScore(existingScore)
      } else {
        const newScore = calculateWalletScore(publicKey.toString())
        setUserScore(newScore)
      }
    }
  }, [connected, publicKey, getWalletScore, calculateWalletScore])

  if (!crowdsale) {
    return (
      <div className="text-center py-12">
        <p className="text-textSecondary">Crowdsale not found</p>
      </div>
    )
  }

  const progress = (crowdsale.currentRaisedSol / crowdsale.hardCapSol) * 100
  const timeLeft = new Date(crowdsale.saleEndTime) - new Date()
  const daysLeft = Math.ceil(timeLeft / (1000 * 60 * 60 * 24))
  const isActive = timeLeft > 0 && crowdsale.saleStatus === 'open'

  const stats = [
    {
      icon: Target,
      label: 'Hard Cap',
      value: `${crowdsale.hardCapSol} SOL`,
      subValue: `${crowdsale.currentRaisedSol} SOL raised`
    },
    {
      icon: Coins,
      label: 'Token Price',
      value: `${crowdsale.tokenPricePerSol} ${crowdsale.tokenSymbol}`,
      subValue: 'per SOL'
    },
    {
      icon: Users,
      label: 'Contributors',
      value: crowdsale.contributions?.length || 0,
      subValue: 'unique wallets'
    },
    {
      icon: Clock,
      label: 'Time Left',
      value: daysLeft > 0 ? `${daysLeft} days` : 'Ended',
      subValue: new Date(crowdsale.saleEndTime).toLocaleDateString()
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <Coins className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-textPrimary">{crowdsale.tokenName}</h1>
            <p className="text-textSecondary">${crowdsale.tokenSymbol}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
          }`}>
            {isActive ? 'Active' : 'Ended'}
          </span>
        </div>
      </div>

      {/* Progress Section */}
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-textPrimary">Sale Progress</h2>
            <span className="text-2xl font-bold text-textPrimary">{progress.toFixed(1)}%</span>
          </div>
          
          <ProgressBar progress={progress} variant="primary" className="h-3" />
          
          <div className="flex justify-between text-sm text-textSecondary">
            <span>{crowdsale.currentRaisedSol} SOL raised</span>
            <span>{crowdsale.hardCapSol} SOL goal</span>
          </div>

          {connected && isActive && (
            <div className="pt-4">
              <button
                onClick={() => setShowContributeModal(true)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                Buy Tokens
              </button>
            </div>
          )}

          {!connected && isActive && (
            <div className="pt-4 text-center">
              <p className="text-textSecondary mb-3">Connect your wallet to participate</p>
              <WalletMultiButton />
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className="w-5 h-5 text-primary" />
              <span className="text-sm text-textSecondary">{stat.label}</span>
            </div>
            <p className="text-lg font-bold text-textPrimary">{stat.value}</p>
            <p className="text-xs text-textSecondary">{stat.subValue}</p>
          </div>
        ))}
      </div>

      {/* User Score (if connected) */}
      {connected && (
        <div className="bg-surface rounded-xl p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <Star className="w-6 h-6 text-yellow-500" />
            <h2 className="text-xl font-semibold text-textPrimary">Your Holder Score</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
              {userScore}
            </div>
            <div className="flex-1">
              <p className="text-textSecondary text-sm">
                Your score is calculated based on on-chain activity including token holding duration, 
                transaction volume, and staking history.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard */}
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <h2 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Leaderboard
        </h2>
        <LeaderboardTable contributions={crowdsale.contributions || []} />
      </div>

      {/* Contribution Modal */}
      {showContributeModal && (
        <ContributionModal
          crowdsale={crowdsale}
          userScore={userScore}
          onClose={() => setShowContributeModal(false)}
        />
      )}
    </div>
  )
}

export default CrowdsaleDetails