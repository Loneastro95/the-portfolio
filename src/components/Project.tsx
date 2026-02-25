import React from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../utils/Projects';

interface ProjectsProps {
  projectFilter: string;
  setProjectFilter: (filter: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projectFilter, setProjectFilter }) => {
  const categories = ['All', 'Web',];
  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setProjectFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
              projectFilter === cat
                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;