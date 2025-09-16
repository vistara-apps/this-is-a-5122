import React from 'react'

function ProgressBar({ progress, variant = 'primary', className = '' }) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'accent':
        return 'bg-gradient-to-r from-green-500 to-emerald-400'
      case 'primary':
      default:
        return 'bg-gradient-to-r from-purple-500 to-pink-500'
    }
  }

  return (
    <div className={`w-full bg-gray-700 rounded-full h-2 ${className}`}>
      <div
        className={`h-2 rounded-full transition-all duration-500 ease-out ${getVariantClasses()}`}
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  )
}

export default ProgressBar