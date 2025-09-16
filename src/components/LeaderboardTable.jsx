import React from 'react'
import { Star, TrendingUp } from 'lucide-react'

function LeaderboardTable({ contributions }) {
  const sortedContributions = [...contributions]
    .sort((a, b) => b.holderScore - a.holderScore)
    .slice(0, 10) // Top 10

  const formatAddress = (address) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400'
    if (score >= 75) return 'text-yellow-400'
    if (score >= 60) return 'text-orange-400'
    return 'text-red-400'
  }

  const getRankIcon = (index) => {
    switch (index) {
      case 0:
        return '🥇'
      case 1:
        return '🥈'
      case 2:
        return '🥉'
      default:
        return `#${index + 1}`
    }
  }

  if (contributions.length === 0) {
    return (
      <div className="text-center py-8">
        <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-3" />
        <p className="text-textSecondary">No contributions yet</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left py-3 px-2 text-sm font-medium text-textSecondary">Rank</th>
            <th className="text-left py-3 px-2 text-sm font-medium text-textSecondary">Wallet</th>
            <th className="text-right py-3 px-2 text-sm font-medium text-textSecondary">Score</th>
            <th className="text-right py-3 px-2 text-sm font-medium text-textSecondary">Contribution</th>
            <th className="text-right py-3 px-2 text-sm font-medium text-textSecondary">Tokens</th>
          </tr>
        </thead>
        <tbody>
          {sortedContributions.map((contribution, index) => (
            <tr
              key={contribution.id}
              className="border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors"
            >
              <td className="py-3 px-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getRankIcon(index)}</span>
                </div>
              </td>
              <td className="py-3 px-2">
                <span className="font-mono text-sm text-textPrimary">
                  {formatAddress(contribution.contributorWallet)}
                </span>
              </td>
              <td className="py-3 px-2 text-right">
                <div className="flex items-center justify-end gap-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className={`font-bold ${getScoreColor(contribution.holderScore)}`}>
                    {contribution.holderScore}
                  </span>
                </div>
              </td>
              <td className="py-3 px-2 text-right">
                <span className="font-medium text-textPrimary">
                  {contribution.solAmount} SOL
                </span>
              </td>
              <td className="py-3 px-2 text-right">
                <span className="text-sm text-textSecondary">
                  {contribution.tokenAmount.toLocaleString()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default LeaderboardTable