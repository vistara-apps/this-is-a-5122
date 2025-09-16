import React, { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { X, Coins, Star, AlertTriangle } from 'lucide-react'
import useCrowdsaleStore from '../store/crowdsaleStore'

function ContributionModal({ crowdsale, userScore, onClose }) {
  const { publicKey } = useWallet()
  const { contributeToSale } = useCrowdsaleStore()
  const [solAmount, setSolAmount] = useState('')
  const [isContributing, setIsContributing] = useState(false)

  const handleContribute = async () => {
    if (!publicKey || !solAmount) return

    setIsContributing(true)

    try {
      const amount = parseFloat(solAmount)
      const tokenAmount = amount * crowdsale.tokenPricePerSol

      const contribution = {
        contributorWallet: publicKey.toString(),
        solAmount: amount,
        tokenAmount,
        holderScore: userScore
      }

      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      contributeToSale(crowdsale.id, contribution)
      onClose()
    } catch (error) {
      console.error('Contribution failed:', error)
    } finally {
      setIsContributing(false)
    }
  }

  const tokenAmount = solAmount ? parseFloat(solAmount) * crowdsale.tokenPricePerSol : 0
  const remainingCap = crowdsale.hardCapSol - crowdsale.currentRaisedSol

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl p-6 w-full max-w-md shadow-modal">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-textPrimary">Buy Tokens</h2>
          <button
            onClick={onClose}
            className="text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          {/* User Score Display */}
          <div className="bg-bg rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-textSecondary">Your Holder Score</span>
            </div>
            <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
              {userScore}
            </div>
            <p className="text-xs text-textSecondary mt-1">
              Higher scores get priority allocation in oversubscribed sales
            </p>
          </div>

          {/* Contribution Input */}
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              SOL Amount
            </label>
            <div className="relative">
              <input
                type="number"
                value={solAmount}
                onChange={(e) => setSolAmount(e.target.value)}
                placeholder="0.0"
                step="0.1"
                min="0.1"
                max={remainingCap}
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 pr-16 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-textSecondary">
                SOL
              </span>
            </div>
          </div>

          {/* Token Calculation */}
          {tokenAmount > 0 && (
            <div className="bg-bg rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-textSecondary">You will receive</span>
                <div className="text-right">
                  <p className="font-bold text-textPrimary">
                    {tokenAmount.toLocaleString()} {crowdsale.tokenSymbol}
                  </p>
                  <p className="text-xs text-textSecondary">
                    @ {crowdsale.tokenPricePerSol} {crowdsale.tokenSymbol}/SOL
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Warning for remaining cap */}
          {parseFloat(solAmount) > remainingCap && (
            <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-yellow-500 font-medium">Amount exceeds remaining cap</p>
                <p className="text-textSecondary">
                  Only {remainingCap.toFixed(2)} SOL remaining in this sale
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleContribute}
              disabled={!solAmount || parseFloat(solAmount) <= 0 || parseFloat(solAmount) > remainingCap || isContributing}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isContributing ? 'Contributing...' : 'Contribute'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContributionModal