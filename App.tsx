
import React, { useState } from 'react';
import { View } from './types/index';
import { NavButton } from './components/NavButton';
import { HomeView } from './views/HomeView';
import { ProjectsView } from './views/ProjectsView';
import { MolangView } from './views/MolangView';
import { DocsView } from './views/DocsView';
import { SnowstormView } from './views/SnowstormView';

export const App = () => {
  const [activeView, setActiveView] = useState<View>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (view: View) => {
      setActiveView(view);
      setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'home': return <HomeView />;
      case 'projects': return <ProjectsView />;
      case 'snowstorm': return <SnowstormView />;
      case 'molang': return <MolangView />;
      case 'docs': return <DocsView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-200">
      {/* Sidebar */}
      <aside className={`w-64 bg-slate-950 border-r border-slate-800 p-4 flex-col fixed h-full z-30 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0 flex shadow-2xl shadow-black' : '-translate-x-full hidden'} md:flex md:translate-x-0`}>
        <div className="mb-8 px-4 pt-2 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-mono font-bold text-lg">B</span>
                </div>
                BedrockDev
            </h2>
            <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-slate-400 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
        
        <nav className="space-y-2 flex-1">
          <NavButton 
            active={activeView === 'home'} 
            onClick={() => handleNavClick('home')} 
            label="Dashboard"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>}
          />
          <NavButton 
            active={activeView === 'projects'} 
            onClick={() => handleNavClick('projects')} 
            label="JSON UI Editor"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>}
          />
          <NavButton 
            active={activeView === 'snowstorm'} 
            onClick={() => handleNavClick('snowstorm')} 
            label="Snowstorm"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>}
          />
          <NavButton 
            active={activeView === 'molang'} 
            onClick={() => handleNavClick('molang')} 
            label="MoLang Queries"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
          />
           <NavButton 
            active={activeView === 'docs'} 
            onClick={() => handleNavClick('docs')} 
            label="Documentation"
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>}
          />
        </nav>
      </aside>
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-slate-950 border-b border-slate-800 z-20 p-4 flex justify-between items-center">
        <span className="font-bold text-white flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-600 rounded flex items-center justify-center text-xs">B</div>
            BedrockDev
        </span>
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-slate-300 p-1 rounded hover:bg-slate-800">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6 md:p-12 overflow-y-auto h-screen pt-20 md:pt-12">
        {renderContent()}
      </main>
    </div>
  );
}
