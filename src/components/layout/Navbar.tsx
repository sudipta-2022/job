export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-white border-b z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
            J
          </div>
          <span className="font-bold text-xl">JobFlow</span>
        </div>

        <input
          placeholder="Search jobs..."
          className="border px-4 py-2 rounded-lg w-80"
        />

        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold">Alex Morgan</p>
            <p className="text-xs text-gray-500">Job Seeker</p>
          </div>

          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center">
            AM
          </div>
        </div>

      </div>
    </nav>
  )
}