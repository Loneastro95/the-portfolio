import React from "react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const descriptions: Record<string, string> = {
    overview: "Welcome back to your workspace dashboard.",
    projects: "A curated showcase of high-impact engineering work.",
    experience: "Career trajectory and detailed professional highlights.",
    skills: "Quantitative analysis of technical proficiency.",
    chat: "Interactive AI support for portfolio navigation.",
  };

  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </h1>
        <p className="text-slate-400 mt-1">{descriptions[activeTab]}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium">Synced with GitHub</span>
        </div>
        <button
          onClick={() => setActiveTab("experience")}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          View Resume
        </button>
      </div>
    </header>
  );
};

export default Header;