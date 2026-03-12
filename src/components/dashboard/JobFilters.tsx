export default function JobFilter() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-lg text-gray-900">🔍 Filters</h2>
        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Clear</button>
      </div>

      <div className="space-y-6">
        <div>
          <p className="font-semibold text-sm text-gray-900 mb-3">Job Type</p>
          <div className="space-y-2">
            <label className="flex items-center text-sm text-gray-700 hover:text-gray-900 cursor-pointer group">
              <input type="checkbox" className="mr-3 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
              <span className="group-hover:translate-x-0.5 transition-transform">Full Time</span>
            </label>
            <label className="flex items-center text-sm text-gray-700 hover:text-gray-900 cursor-pointer group">
              <input type="checkbox" className="mr-3 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
              <span className="group-hover:translate-x-0.5 transition-transform">Remote</span>
            </label>
          </div>
        </div>

        <div className="border-t pt-6">
          <p className="font-semibold text-sm text-gray-900 mb-3">Experience</p>
          <div className="space-y-2">
            <label className="flex items-center text-sm text-gray-700 hover:text-gray-900 cursor-pointer group">
              <input type="checkbox" className="mr-3 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
              <span className="group-hover:translate-x-0.5 transition-transform">0-2 Years</span>
            </label>
            <label className="flex items-center text-sm text-gray-700 hover:text-gray-900 cursor-pointer group">
              <input type="checkbox" className="mr-3 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"/>
              <span className="group-hover:translate-x-0.5 transition-transform">3-5 Years</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}