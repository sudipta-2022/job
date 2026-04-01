'use client'

import { useState } from 'react'

interface JobCardProps {
  title: string
  company: string
  location: string
  salary: string
  postedAt?: string
  companyLogo?: string
  tags?: string[]
}

export default function JobCard({
  title,
  company,
  location,
  salary,
  postedAt = '2 days ago',
  companyLogo,
  tags = ['Full Time', 'Remote']
}: JobCardProps) {
  const [saved, setSaved] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Generate company initials for fallback logo
  const initials = company.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  // Random gradient for company logo fallback
  const gradients = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-emerald-500 to-teal-500',
    'from-orange-500 to-amber-500',
    'from-indigo-500 to-violet-500'
  ]
  const gradient = gradients[company.length % gradients.length]

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative bg-white rounded-2xl p-5 sm:p-6 
        shadow-sm hover:shadow-xl 
        transition-all duration-300 ease-out
        cursor-pointer border border-gray-100 
        hover:border-indigo-200 hover:-translate-y-1
        group overflow-hidden
      `}
    >
      {/* Hover gradient overlay */}
      <div className={`
        absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/30
        transition-opacity duration-300
        ${isHovered ? 'opacity-100' : 'opacity-0'}
      `} />

      <div className="relative flex gap-4">
        {/* Company Logo */}
        <div className={`
          flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl 
          bg-gradient-to-br ${gradient}
          flex items-center justify-center text-white font-bold text-sm sm:text-base
          shadow-lg transition-transform duration-300
          ${isHovered ? 'scale-110 rotate-3' : ''}
        `}>
          {companyLogo ? (
            <img src={companyLogo} alt={company} className="w-full h-full object-cover rounded-xl" />
          ) : (
            initials
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className={`
                font-bold text-lg sm:text-xl text-gray-900 
                group-hover:text-indigo-600 transition-colors duration-200
                truncate
              `}>
                {title}
              </h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="font-semibold text-sm text-gray-700">{company}</span>
                <span className="hidden sm:inline text-gray-300">•</span>
                <span className="text-xs sm:text-sm text-gray-500">{postedAt}</span>
              </div>
            </div>

            {/* Save Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation()
                setSaved(!saved)
              }}
              className={`
                flex-shrink-0 p-2 rounded-xl transition-all duration-200
                ${saved 
                  ? 'bg-rose-50 text-rose-500 scale-110' 
                  : 'text-gray-300 hover:text-gray-400 hover:bg-gray-50 opacity-0 sm:opacity-100 group-hover:opacity-100'
                }
              `}
            >
              <svg 
                className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                />
              </svg>
            </button>
          </div>

          {/* Details Row */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-sm">
            <span className="flex items-center gap-1.5 text-gray-600">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate max-w-[120px] sm:max-w-none">{location}</span>
            </span>
            
            <span className="flex items-center gap-1.5 text-gray-600">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {salary}
            </span>

            {/* Quick Apply - Shows on hover */}
            <span className={`
              hidden sm:flex items-center gap-1 text-indigo-600 font-semibold
              transition-all duration-300
              ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}
            `}>
              Apply Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag, index) => {
              const colors = [
                'bg-indigo-50 text-indigo-700 border-indigo-100',
                'bg-emerald-50 text-emerald-700 border-emerald-100',
                'bg-amber-50 text-amber-700 border-amber-100',
                'bg-rose-50 text-rose-700 border-rose-100'
              ]
              return (
                <span 
                  key={index}
                  className={`
                    px-3 py-1.5 text-xs font-semibold rounded-lg border
                    transition-all duration-200
                    ${colors[index % colors.length]}
                  `}
                >
                  {tag}
                </span>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500
        transform origin-left transition-transform duration-300
        ${isHovered ? 'scale-x-100' : 'scale-x-0'}
      `} />
    </div>
  )
}