import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Calendar, DollarSign, Target, Clock, Coins } from 'lucide-react'
import useCrowdsaleStore from '../store/crowdsaleStore'

function CreateCrowdsale() {
  const navigate = useNavigate()
  const { connected, publicKey } = useWallet()
  const { createCrowdsale } = useCrowdsaleStore()

  const [formData, setFormData] = useState({
    tokenName: '',
    tokenSymbol: '',
    tokenDecimals: 9,
    saleStartTime: '',
    saleEndTime: '',
    hardCapSol: '',
    tokenPricePerSol: '',
    mintedTokensSupply: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || '' : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!connected || !publicKey) return

    setIsSubmitting(true)

    try {
      const crowdsaleData = {
        ...formData,
        creatorWallet: publicKey.toString(),
        saleStartTime: new Date(formData.saleStartTime),
        saleEndTime: new Date(formData.saleEndTime),
        hardCapSol: parseFloat(formData.hardCapSol),
        tokenPricePerSol: parseFloat(formData.tokenPricePerSol),
        mintedTokensSupply: parseFloat(formData.mintedTokensSupply)
      }

      const crowdsaleId = createCrowdsale(crowdsaleData)
      
      // Simulate deployment delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      navigate(`/crowdsale/${crowdsaleId}`)
    } catch (error) {
      console.error('Failed to create crowdsale:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!connected) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <div className="bg-surface rounded-xl p-8 shadow-card">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Coins className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-textPrimary mb-4">Connect Your Wallet</h2>
          <p className="text-textSecondary mb-6">
            You need to connect your Solana wallet to create a crowdsale
          </p>
          <WalletMultiButton />
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-textPrimary mb-2">Create Crowdsale</h1>
        <p className="text-textSecondary">
          Launch a fair token sale with automated distribution and holder scoring
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-surface rounded-xl p-6 shadow-card">
          <h2 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
            <Coins className="w-5 h-5" />
            Token Information
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Token Name
              </label>
              <input
                type="text"
                name="tokenName"
                value={formData.tokenName}
                onChange={handleInputChange}
                placeholder="e.g., SolanaVibe"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Token Symbol
              </label>
              <input
                type="text"
                name="tokenSymbol"
                value={formData.tokenSymbol}
                onChange={handleInputChange}
                placeholder="e.g., VIBE"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Token Decimals
              </label>
              <input
                type="number"
                name="tokenDecimals"
                value={formData.tokenDecimals}
                onChange={handleInputChange}
                min="0"
                max="18"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Total Supply
              </label>
              <input
                type="number"
                name="mintedTokensSupply"
                value={formData.mintedTokensSupply}
                onChange={handleInputChange}
                placeholder="1000000"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 shadow-card">
          <h2 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Sale Parameters
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Hard Cap (SOL)
              </label>
              <input
                type="number"
                name="hardCapSol"
                value={formData.hardCapSol}
                onChange={handleInputChange}
                placeholder="1000"
                step="0.1"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Price (Tokens per SOL)
              </label>
              <input
                type="number"
                name="tokenPricePerSol"
                value={formData.tokenPricePerSol}
                onChange={handleInputChange}
                placeholder="1000"
                step="0.01"
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 shadow-card">
          <h2 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Sale Timeline
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Start Time
              </label>
              <input
                type="datetime-local"
                name="saleStartTime"
                value={formData.saleStartTime}
                onChange={handleInputChange}
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                End Time
              </label>
              <input
                type="datetime-local"
                name="saleEndTime"
                value={formData.saleEndTime}
                onChange={handleInputChange}
                className="w-full bg-bg border border-gray-600 rounded-lg px-4 py-3 text-textPrimary focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? 'Creating Crowdsale...' : 'Create Crowdsale'}
        </button>
      </form>
    </div>
  )
}

export default CreateCrowdsale