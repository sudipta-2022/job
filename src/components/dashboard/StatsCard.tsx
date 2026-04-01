interface StatsCardProps {
  title: string
  value: string
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon?: React.ReactNode
  color?: 'blue' | 'purple' | 'green' | 'orange' | 'pink' | 'indigo'
  size?: 'sm' | 'md' | 'lg'
}

const colorClasses = {
  blue: 'from-blue-500 to-cyan-500 shadow-blue-500/25',
  purple: 'from-purple-500 to-violet-500 shadow-purple-500/25',
  green: 'from-emerald-500 to-teal-500 shadow-emerald-500/25',
  orange: 'from-orange-500 to-amber-500 shadow-orange-500/25',
  pink: 'from-pink-500 to-rose-500 shadow-pink-500/25',
  indigo: 'from-indigo-500 to-purple-500 shadow-indigo-500/25'
}

const sizeClasses = {
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8'
}

const valueSizes = {
  sm: 'text-2xl',
  md: 'text-3xl sm:text-4xl',
  lg: 'text-4xl sm:text-5xl'
}

export default function StatsCard({ 
  title, 
  value, 
  change,
  changeType = 'neutral',
  icon, 
  color = 'blue',
  size = 'md'
}: StatsCardProps) {
  const changeColors = {
    positive: 'text-emerald-600 bg-emerald-50',
    negative: 'text-rose-600 bg-rose-50',
    neutral: 'text-gray-600 bg-gray-100'
  }

  return (
    <div className={`
      relative overflow-hidden rounded-2xl 
      bg-white/70 backdrop-blur-sm 
      border border-white/20 
      shadow-lg shadow-gray-200/50 
      hover:shadow-xl hover:shadow-gray-300/50 
      hover:-translate-y-1 
      transition-all duration-300 ease-out
      group cursor-pointer
      ${sizeClasses[size]}
    `}>
      {/* Gradient overlay on hover */}
      <div className={`
        absolute inset-0 opacity-0 group-hover:opacity-5 
        bg-gradient-to-br ${colorClasses[color]} 
        transition-opacity duration-300
      `} />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider truncate">
              {title}
            </p>
            {change && (
              <span className={`
                inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold
                ${changeColors[changeType]}
              `}>
                {changeType === 'positive' && '↑'}
                {changeType === 'negative' && '↓'}
                {change}
              </span>
            )}
          </div>
          
          <p className={`
            font-bold text-gray-900 tracking-tight
            ${valueSizes[size]}
          `}>
            {value}
          </p>
        </div>

        {icon && (
          <div className={`
            flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 
            rounded-2xl 
            bg-gradient-to-br ${colorClasses[color]}
            flex items-center justify-center 
            text-white text-xl sm:text-2xl
            shadow-lg 
            group-hover:scale-110 group-hover:rotate-3 
            transition-all duration-300 ease-out
          `}>
            {icon}
          </div>
        )}
      </div>

      {/* Bottom accent line */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-1 
        bg-gradient-to-r ${colorClasses[color]} 
        transform scale-x-0 group-hover:scale-x-100 
        transition-transform duration-300 origin-left
      `} />
    </div>
  )
}