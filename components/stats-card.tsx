import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  label: string
  trend?: { value: number; isPositive: boolean }
  className?: string
}

export function StatsCard({ title, value, label, trend, className }: StatsCardProps) {
  return (
    <div className={cn('bg-white rounded-xl border border-slate-200 p-6', className)}>
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
        {title}
      </p>
      <div className="flex items-baseline justify-between">
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        {trend && (
          <div className={cn(
            'flex items-center text-xs font-medium',
            trend.isPositive ? 'text-green-600' : 'text-red-600'
          )}>
            {trend.isPositive ? (
              <TrendingUp className="w-3 h-3 mr-1" />
            ) : (
              <TrendingDown className="w-3 h-3 mr-1" />
            )}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  )
}
