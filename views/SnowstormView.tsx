
import React, { useState, useEffect } from 'react';
import { Project } from '../types/index';
import { ProjectService } from '../services/ProjectService';

export const SnowstormView = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProjectName, setNewProjectName] = useState('');

  useEffect(() => {
    setProjects(ProjectService.getAll('particle'));
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const project = ProjectService.create(newProjectName || 'Untitled Particle', 'particle');
    setProjects(ProjectService.getAll('particle'));
    setNewProjectName('');
    openEditor(project.id);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this particle?')) {
      ProjectService.delete(id);
      setProjects(ProjectService.getAll('particle'));
    }
  };

  const openEditor = (id: string) => {
    const width = Math.min(window.screen.width, 1400);
    const height = Math.min(window.screen.height, 900);
    window.open(
        `editor.html?id=${id}`, 
        `SnowstormEditor_${id}`, 
        `width=${width},height=${height},menubar=no,toolbar=no,location=no,status=no`
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
             <h2 className="text-2xl font-bold text-white">Snowstorm Projects</h2>
             <span className="text-xs bg-blue-900 text-blue-300 px-2 py-1 rounded border border-blue-700">Particles</span>
        </div>
       
        <form onSubmit={handleCreate} className="flex gap-2">
            <input 
                type="text" 
                placeholder="Particle Name..." 
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors text-white"
            />
            <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                Create
            </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map(project => (
          <div key={project.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all group relative">
            <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-blue-900/50 rounded-lg flex items-center justify-center text-blue-400">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                </div>
                <button 
                    onClick={() => handleDelete(project.id)}
                    className="text-slate-600 hover:text-red-400 transition-colors p-1"
                    title="Delete Project"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
            <h3 className="font-bold text-lg text-white mb-1">{project.name}</h3>
            <p className="text-xs text-slate-500 mb-4">Last edited: {new Date(project.lastModified).toLocaleDateString()}</p>
            
            <button 
                onClick={() => openEditor(project.id)}
                className="w-full bg-slate-700 hover:bg-blue-600 text-white py-2 rounded transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
                Open Snowstorm 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </button>
          </div>
        ))}

        {projects.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                No particle projects found.
            </div>
        )}
      </div>
    </div>
  );
};
