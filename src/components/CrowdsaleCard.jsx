import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Target, TrendingUp, Users } from 'lucide-react'
import ProgressBar from './ProgressBar'

function CrowdsaleCard({ crowdsale }) {
  const progress = (crowdsale.currentRaisedSol / crowdsale.hardCapSol) * 100
  const daysLeft = Math.ceil((new Date(crowdsale.saleEndTime) - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <Link
      to={`/crowdsale/${crowdsale.id}`}
      className="block bg-surface rounded-xl p-6 shadow-card hover:shadow-lg transition-all duration-200 hover:-translate-y-1 border border-gray-700 hover:border-purple-500"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-textPrimary">{crowdsale.tokenName}</h3>
            <p className="text-textSecondary">${crowdsale.tokenSymbol}</p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
            Active
          </span>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-textSecondary">Progress</span>
            <span className="text-textPrimary font-medium">{progress.toFixed(1)}%</span>
          </div>
          <ProgressBar progress={progress} variant="primary" />
          <div className="flex justify-between text-sm text-textSecondary">
            <span>{crowdsale.currentRaisedSol} SOL</span>
            <span>{crowdsale.hardCapSol} SOL</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" />
            <div>
              <p className="text-xs text-textSecondary">Price</p>
              <p className="text-sm font-medium text-textPrimary">
                {crowdsale.tokenPricePerSol} {crowdsale.tokenSymbol}/SOL
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-accent" />
            <div>
              <p className="text-xs text-textSecondary">Time Left</p>
              <p className="text-sm font-medium text-textPrimary">
                {daysLeft > 0 ? `${daysLeft} days` : 'Ending soon'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-textSecondary" />
            <span className="text-sm text-textSecondary">
              {crowdsale.contributions?.length || 0} contributors
            </span>
          </div>
          <div className="text-sm font-medium text-primary">
            View Details →
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CrowdsaleCard