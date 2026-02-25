import React from 'react';
import type { ProjectType } from '../types/Project';

const ProjectCard: React.FC<{ project: ProjectType }> = ({ project }) => {
  return (
    <div className="group bg-slate-800/40 rounded-2xl border border-slate-700/50 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 flex flex-col">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 right-4 flex gap-2">
          {project.techStack.slice(0, 2).map(tech => (
            <span key={tech} className="px-2 py-1 bg-slate-900/80 backdrop-blur-md rounded text-[10px] font-bold text-slate-300 uppercase">
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">
            {project.title}
          </h3>
          <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded-full border border-indigo-500/20">
            {project.category}
          </span>
        </div>
        
        <p className="text-slate-400 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        
        {/* <div className="grid grid-cols-3 gap-2 mb-6 border-y border-slate-700/50 py-3">
          <div className="text-center">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Commits</p>
            <p className="text-sm font-semibold text-slate-200">{project.metrics.commits}</p>
          </div>
          <div className="text-center border-x border-slate-700/50">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Stars</p>
            <p className="text-sm font-semibold text-slate-200">{project.metrics.stars}</p>
          </div>
          <div className="text-center">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Users</p>
            <p className="text-sm font-semibold text-slate-200">{project.metrics.users}</p>
          </div>
        </div> */}

        <div className="flex gap-3 mt-auto">
          <a 
            href={project.githubUrl} 
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            Repo
          </a>
          <a 
            href={project.liveUrl} 
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
