'use client'

import { useState } from 'react'

interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterSection {
  id: string
  title: string
  icon: React.ReactNode
  options: FilterOption[]
}

const filterSections: FilterSection[] = [
  {
    id: 'jobType',
    title: 'Job Type',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    options: [
      { id: 'fulltime', label: 'Full Time', count: 128 },
      { id: 'remote', label: 'Remote', count: 84 },
      { id: 'contract', label: 'Contract', count: 42 },
      { id: 'parttime', label: 'Part Time', count: 23 },
      { id: 'internship', label: 'Internship', count: 15 }
    ]
  },
  {
    id: 'experience',
    title: 'Experience',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    options: [
      { id: 'entry', label: 'Entry Level', count: 45 },
      { id: 'mid', label: 'Mid Level', count: 89 },
      { id: 'senior', label: 'Senior Level', count: 56 },
      { id: 'lead', label: 'Lead / Manager', count: 23 }
    ]
  },
  {
    id: 'salary',
    title: 'Salary Range',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    options: [
      { id: '0-50', label: '$0 - $50k', count: 34 },
      { id: '50-100', label: '$50k - $100k', count: 78 },
      { id: '100-150', label: '$100k - $150k', count: 45 },
      { id: '150+', label: '$150k+', count: 12 }
    ]
  }
]

export default function JobFilter() {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(filterSections.map(s => s.id))
  )
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleFilter = (id: string) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const toggleSection = (id: string) => {
    const next = new Set(expanded)
    next.has(id) ? next.delete(id) : next.add(id)
    setExpanded(next)
  }

  const clearAll = () => setSelected(new Set())

  const FilterContent = () => (
    <div className="space-y-1">
      {filterSections.map((section) => {
        const isExpanded = expanded.has(section.id)
        
        return (
          <div key={section.id} className="border-b border-gray-100/80 last:border-0">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between py-3.5 px-2 rounded-lg hover:bg-gray-50/80 transition-all duration-200 group"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-gray-400 group-hover:text-indigo-500 transition-colors">
                  {section.icon}
                </span>
                <span className="font-semibold text-sm text-gray-800">
                  {section.title}
                </span>
              </div>
              <svg 
                className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div className={`
              overflow-hidden transition-all duration-300 ease-out
              ${isExpanded ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}
            `}>
              <div className="pb-4 pt-1 space-y-0.5">
                {section.options.map((opt) => {
                  const active = selected.has(opt.id)
                  return (
                    <label 
                      key={opt.id}
                      onClick={() => toggleFilter(opt.id)}
                      className={`
                        flex items-center justify-between p-2.5 rounded-xl cursor-pointer
                        transition-all duration-200 group/select
                        ${active 
                          ? 'bg-indigo-50/80 shadow-sm shadow-indigo-100' 
                          : 'hover:bg-gray-50'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-[18px] h-[18px] rounded-md flex items-center justify-center
                          transition-all duration-200 border-2
                          ${active 
                            ? 'bg-indigo-600 border-indigo-600 shadow-sm shadow-indigo-500/20' 
                            : 'border-gray-300 group-hover/select:border-indigo-400 bg-white'
                          }
                        `}>
                          {active && (
                            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`
                          text-sm font-medium transition-colors
                          ${active ? 'text-indigo-900' : 'text-gray-600 group-hover/select:text-gray-900'}
                        `}>
                          {opt.label}
                        </span>
                      </div>
                      {opt.count && (
                        <span className={`
                          text-[11px] font-bold px-2 py-0.5 rounded-full min-w-[24px] text-center
                          transition-colors
                          ${active 
                            ? 'bg-indigo-200 text-indigo-700' 
                            : 'bg-gray-100 text-gray-500'
                          }
                        `}>
                          {opt.count}
                        </span>
                      )}
                    </label>
                  )
                })}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <>
      {/* Mobile Trigger */}
      <div className="lg:hidden">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`
            w-full flex items-center justify-between p-4 rounded-2xl
            bg-white shadow-lg shadow-gray-200/50 border border-gray-100
            transition-all duration-300 active:scale-[0.99]
            ${mobileOpen ? 'ring-2 ring-indigo-500/20' : ''}
          `}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-gray-900">Filters</p>
              <p className="text-xs text-gray-500">
                {selected.size > 0 ? `${selected.size} selected` : 'Refine search'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {selected.size > 0 && (
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
            )}
            <svg 
              className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${mobileOpen ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>

        {/* Mobile Panel */}
        <div className={`
          overflow-hidden transition-all duration-300 ease-out
          ${mobileOpen ? 'max-h-[800px] mt-3 opacity-100' : 'max-h-0 opacity-0'}
        `}>
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-5 shadow-xl shadow-gray-200/50 border border-gray-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900">All Filters</h3>
              {selected.size > 0 && (
                <button 
                  onClick={clearAll}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Clear {selected.size}
                </button>
              )}
            </div>
            <FilterContent />
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block">
        <div className="bg-white/70 backdrop-blur-2xl rounded-3xl p-6 shadow-xl shadow-gray-200/30 sticky top-28 border border-white/60">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900">Filters</h3>
            </div>
            {selected.size > 0 && (
              <button 
                onClick={clearAll}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-all duration-200"
              >
                Clear
              </button>
            )}
          </div>

          <FilterContent />
        </div>
      </aside>
    </>
  )
}