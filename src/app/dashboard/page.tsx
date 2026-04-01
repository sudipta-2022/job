import Navbar from "@/components/layout/Navbar"
import StatsCard from "@/components/dashboard/StatsCard"
import FiltersSidebar from "@/components/dashboard/JobFilters"
import JobCard from "@/components/dashboard/JobCard"
import JobDetails from "@/components/dashboard/JobDetails"

const jobs = [
  {
    title: "Senior Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹25L - ₹35L"
  },
  {
    title: "Laravel Developer",
    company: "Startup Inc",
    location: "Remote",
    salary: "₹12L - ₹18L"
  },
  {
    title: "React Native Developer",
    company: "Meta",
    location: "Hyderabad",
    salary: "₹20L - ₹30L"
  },
  {
    title: "Full Stack Engineer",
    company: "Amazon",
    location: "Bangalore",
    salary: "₹30L - ₹45L"
  },
  {
    title: "UI/UX Designer",
    company: "Microsoft",
    location: "Hyderabad",
    salary: "₹18L - ₹28L"
  }
]

export default function Dashboard() {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Track your job search progress</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatsCard title="Total Jobs" value="1284" icon="💼" color="blue" />
          <StatsCard title="Applications" value="48" icon="📝" color="purple" />
          <StatsCard title="Interviews" value="12" icon="🎯" color="green" />
          <StatsCard title="Saved" value="24" icon="⭐" color="orange" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3">
            <FiltersSidebar />
          </div>

          <div className="lg:col-span-5 space-y-4">
            {jobs.map((job, index) => (
              <JobCard key={index} {...job} />
            ))}
          </div>

          <div className="hidden lg:block lg:col-span-4">
            <JobDetails />
          </div>
        </div>
      </main>
    </div>
  )
}