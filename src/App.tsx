
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/Overview';
import Projects from './components/Project';
import Experience from './components/Experience';
import Skills from './components/Skills';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [projectFilter, setProjectFilter] = useState('All');



  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth">
        {/* Header */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        {activeTab === 'overview' && (
          <Overview activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'projects' && (
          <Projects projectFilter={projectFilter} setProjectFilter={setProjectFilter} />
        )}

        {activeTab === 'experience' && (
          <Experience />
        )}

        {activeTab === 'skills' && (
          <Skills />
        )}

        {activeTab === 'chat' && (
          <div className="max-w-4xl mx-auto h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-700">
            <ChatWidget />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
