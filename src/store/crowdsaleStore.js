import { create } from 'zustand'

const useCrowdsaleStore = create((set, get) => ({
  crowdsales: [
    {
      id: '1',
      tokenName: 'SolanaVibe',
      tokenSymbol: 'VIBE',
      tokenDecimals: 9,
      creatorWallet: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
      saleStartTime: new Date('2024-12-20T10:00:00Z'),
      saleEndTime: new Date('2024-12-27T10:00:00Z'),
      hardCapSol: 1000,
      tokenPricePerSol: 1000,
      currentRaisedSol: 650,
      mintedTokensSupply: 1000000,
      saleStatus: 'open',
      contributions: [
        {
          id: '1',
          contributorWallet: '3xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
          solAmount: 25,
          tokenAmount: 25000,
          timestamp: new Date('2024-12-20T12:00:00Z'),
          holderScore: 85
        },
        {
          id: '2',
          contributorWallet: '5xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
          solAmount: 50,
          tokenAmount: 50000,
          timestamp: new Date('2024-12-20T14:00:00Z'),
          holderScore: 92
        },
        {
          id: '3',
          contributorWallet: '9xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
          solAmount: 15,
          tokenAmount: 15000,
          timestamp: new Date('2024-12-21T09:00:00Z'),
          holderScore: 78
        }
      ]
    }
  ],

  walletScores: {
    '3xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU': { score: 85, lastUpdated: new Date() },
    '5xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU': { score: 92, lastUpdated: new Date() },
    '9xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU': { score: 78, lastUpdated: new Date() },
  },

  createCrowdsale: (crowdsaleData) => {
    const newCrowdsale = {
      ...crowdsaleData,
      id: Date.now().toString(),
      currentRaisedSol: 0,
      saleStatus: 'open',
      contributions: []
    }
    set((state) => ({
      crowdsales: [...state.crowdsales, newCrowdsale]
    }))
    return newCrowdsale.id
  },

  contributeToSale: (crowdsaleId, contribution) => {
    set((state) => ({
      crowdsales: state.crowdsales.map(crowdsale => 
        crowdsale.id === crowdsaleId
          ? {
              ...crowdsale,
              currentRaisedSol: crowdsale.currentRaisedSol + contribution.solAmount,
              contributions: [...crowdsale.contributions, {
                ...contribution,
                id: Date.now().toString(),
                timestamp: new Date()
              }]
            }
          : crowdsale
      )
    }))
  },

  calculateWalletScore: (walletAddress) => {
    // Simulated scoring algorithm based on on-chain activity
    const baseScore = Math.floor(Math.random() * 40) + 60 // 60-100 range
    const activityBonus = Math.floor(Math.random() * 20) // 0-20 bonus
    const finalScore = Math.min(100, baseScore + activityBonus)
    
    set((state) => ({
      walletScores: {
        ...state.walletScores,
        [walletAddress]: {
          score: finalScore,
          lastUpdated: new Date()
        }
      }
    }))
    
    return finalScore
  },

  getCrowdsale: (id) => {
    return get().crowdsales.find(crowdsale => crowdsale.id === id)
  },

  getWalletScore: (walletAddress) => {
    return get().walletScores[walletAddress]?.score || 0
  }
}))

export default useCrowdsaleStore