// File: frontend/src/components/StatsCard.tsx
import React from 'react'

type Props = {
  title: string
  value: string | number
  subtitleTop?: string | null
  subtitleBottom?: string | null
}

const StatsCard: React.FC<Props> = ({ title, value, subtitleTop, subtitleBottom }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
      <div className="mt-3 text-xs text-gray-400 space-y-1">
        {subtitleTop && <div>{subtitleTop}</div>}
        {subtitleBottom && <div>{subtitleBottom}</div>}
      </div>
    </div>
  )
}

export default StatsCard
