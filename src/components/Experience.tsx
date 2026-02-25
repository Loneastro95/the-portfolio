import React from 'react'
import { EXPERIENCES } from '../utils/Experience'

const Experience:React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
                <div className="bg-slate-800/30 border border-slate-700/50 p-8 rounded-3xl relative overflow-hidden">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                     <div>
                        <h2 className="text-2xl font-bold mb-2">Professional Journey</h2>
                        <p className="text-slate-400">Totaling 4+ years of high-intensity software engineering across diverse sectors.</p>
                     </div>
                     <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-colors shrink-0 shadow-lg shadow-indigo-500/20">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download PDF
                     </button>
                   </div>
                   <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                     <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                     </svg>
                   </div>
                </div>
    
                <div className="relative space-y-8 before:absolute before:left-[17px] before:top-4 before:bottom-0 before:w-0.5 before:bg-slate-800">
                  {EXPERIENCES.map((exp, idx) => (
                    <div key={idx} className="relative pl-12 group">
                      <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center z-10 group-hover:border-indigo-500 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                      </div>
                      <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl hover:border-slate-600 transition-colors shadow-sm">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                            <p className="text-indigo-400 font-semibold">{exp.company}</p>
                          </div>
                          <span className="px-4 py-1 rounded-full bg-slate-900 text-slate-400 text-sm font-medium border border-slate-700">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="space-y-3 mb-6">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                              <span className="text-indigo-500 mt-1">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map(s => (
                            <span key={s} className="px-3 py-1 bg-slate-900/50 text-slate-300 text-xs rounded-lg border border-slate-700/50">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
  )
}

export default Experience
