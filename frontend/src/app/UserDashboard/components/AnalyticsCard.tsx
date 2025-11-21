// File: frontend/src/components/AnalyticsCards.tsx
import React from 'react'
import StatsCard from './StatsCard'

const AnalyticsCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      <StatsCard title="Total Point" value="300" subtitleTop="Point Used: 150" subtitleBottom="Outstanding Points: 200" />
      <StatsCard title="Total Order" value="290" subtitleTop="Target Spend: 150" subtitleBottom="Avg Order Value: 200" />
      <StatsCard title="Total Visit" value="180" subtitleTop="Last Visit: 24 Aug 2022" subtitleBottom={null} />
    </div>
  )
}

export default AnalyticsCards