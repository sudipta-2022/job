interface JobCardProps {
  title: string
  company: string
  location: string
  salary: string
}

export default function JobCard({
  title,
  company,
  location,
  salary
}: JobCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 font-medium mt-1">{company}</p>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>

      <div className="flex gap-4 text-sm text-gray-600 mt-4">
        <span className="flex items-center gap-1">📍 {location}</span>
        <span className="flex items-center gap-1">💰 {salary}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-700 rounded-lg">
          Full Time
        </span>
        <span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-green-50 to-green-100 text-green-700 rounded-lg">
          Remote
        </span>
      </div>
    </div>
  )
}