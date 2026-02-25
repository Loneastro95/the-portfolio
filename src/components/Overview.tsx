import React from 'react'
import ProjectCard from './ProjectCard'
import { BIOGRAPHY } from '../utils/Biography'
import { SKILLS } from '../utils/Skill'
import { PROJECTS } from '../utils/Projects'

interface OverviewProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Overview:React.FC<OverviewProps> = ({ setActiveTab }) => {

      const stats = [
    {
      label: "Total Experience",
      value: "4+ Yrs",
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      label: "Projects Completed",
      value: "45+",
      icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    },
    {
      label: "Tech Stack Count",
      value: "24",
      icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
    },
  ];
    
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stats */}
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl hover:border-indigo-500/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={stat.icon}
                      />
                    </svg>
                  </div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Resume Section CTA */}
            <div className="lg:col-span-1 bg-indigo-600 rounded-3xl p-8 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Detailed Resume</h3>
                <p className="text-indigo-100 text-sm mb-6 opacity-90 leading-relaxed">
                  Looking for technical depth? Explore my career path and
                  specific achievements.
                </p>
                <button
                  onClick={() => setActiveTab("experience")}
                  className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-xl hover:scale-105 transition-transform"
                >
                  View Timeline
                </button>
              </div>
              <svg
                className="absolute -bottom-10 -right-10 w-48 h-48 text-white/10 group-hover:scale-110 transition-transform duration-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
            </div>

            {/* Quick Bio */}
            <div className="lg:col-span-1 bg-slate-800/40 border border-slate-700/50 p-8 rounded-2xl flex flex-col">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full" />
                About Me
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {BIOGRAPHY}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {SKILLS.slice(0, 5).map((s) => (
                  <span
                    key={s.name}
                    className="px-3 py-1 bg-slate-900 text-slate-400 text-xs rounded-full border border-slate-700"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Featured Project */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Latest Masterpiece</h3>
                <button
                  onClick={() => setActiveTab("projects")}
                  className="text-indigo-400 text-sm font-medium hover:text-indigo-300 transition-colors"
                >
                  See all work →
                </button>
              </div>
              <ProjectCard project={PROJECTS[0]} />
            </div>
          </div>
  )
}

export default Overview
