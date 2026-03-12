interface StatsCardProps {
  title: string
  value: string
  icon?: string
  color?: 'blue' | 'purple' | 'green' | 'orange'
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
  orange: 'from-orange-500 to-orange-600'
}

export default function StatsCard({ title, value, icon, color = 'blue' }: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        {icon && (
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}