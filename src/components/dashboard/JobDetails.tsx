export default function JobDetails() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24 border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Senior React Developer
        </h2>
        <p className="text-gray-600 font-medium">Tech Company • Remote</p>
      </div>

      <div className="flex gap-2 mb-6">
        <span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-lg">💼 Full Time</span>
        <span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-green-50 to-green-100 text-green-700 rounded-lg">🏠 Remote</span>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-2">About the role</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          We are looking for a React developer with 3+ years experience
          building modern web applications using Next.js and TypeScript.
        </p>
      </div>

      <div className="space-y-3">
        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
          Apply Now
        </button>
        <button className="w-full border-2 border-gray-200 text-gray-700 px-6 py-3 rounded-xl hover:border-gray-300 hover:bg-gray-50 font-semibold transition-all duration-300">
          Save Job
        </button>
      </div>
    </div>
  )
}