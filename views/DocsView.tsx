
import React from 'react';
import { Card } from '../components/Card';

interface DocLinkProps {
  title: string;
  url: string;
  desc: string;
  icon: React.ReactNode;
}

const DocLink = ({ title, url, desc, icon }: DocLinkProps) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noopener noreferrer"
    className="block group bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 p-4 rounded-lg transition-all"
  >
    <div className="flex items-start gap-4">
      <div className="p-2 bg-slate-800 group-hover:bg-emerald-900/30 rounded-lg text-emerald-500 transition-colors">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-slate-200 group-hover:text-emerald-400 transition-colors flex items-center gap-2">
          {title}
          <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
        </h4>
        <p className="text-sm text-slate-500 mt-1">{desc}</p>
      </div>
    </div>
  </a>
);

export const DocsView = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">API Documentation</h2>
          <p className="text-slate-400">Essential resources for Bedrock Edition development.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-emerald-400 border-b border-emerald-900/50 pb-2">JSON UI System</h3>
          <div className="grid gap-4">
            <DocLink 
              title="JSON UI Introduction" 
              url="https://wiki.bedrock.dev/json-ui/json-ui-intro.html"
              desc="The comprehensive guide to getting started with Bedrock's UI engine."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>}
            />
            <DocLink 
              title="UI Controls Reference" 
              url="https://wiki.bedrock.dev/json-ui/json-ui-documentation.html"
              desc="Properties, types, and structures for JSON UI controls."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>}
            />
          </div>

          <h3 className="text-xl font-bold text-purple-400 border-b border-purple-900/50 pb-2 mt-8">Scripting API</h3>
          <div className="grid gap-4">
            <DocLink 
              title="Script API Reference" 
              url="https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/"
              desc="Official Microsoft documentation for the GameTest Framework & Script API."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>}
            />
            <DocLink 
              title="@minecraft/server" 
              url="https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/minecraft-server"
              desc="Core module reference for entity manipulation and world events."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>}
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-blue-400 border-b border-blue-900/50 pb-2">MoLang & Animations</h3>
          <div className="grid gap-4">
             <DocLink 
              title="MoLang Documentation" 
              url="https://wiki.bedrock.dev/concepts/molang.html"
              desc="Syntax guide, math functions, and query references."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M12 17h.01M15 17h.01M9 11h6v2H9z"></path></svg>}
            />
            <DocLink 
              title="Animation Controllers" 
              url="https://wiki.bedrock.dev/animation-controllers/animation-controllers-intro.html"
              desc="State machine logic for entities and UI."
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
            />
          </div>

          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mt-8">
            <h4 className="font-bold text-white mb-4">Community Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                    <a href="https://discord.gg/bedrock-oss" target="_blank" className="hover:text-white transition-colors">Bedrock OSS Discord</a>
                </li>
                <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    <a href="https://github.com/Mojang/bedrock-samples" target="_blank" className="hover:text-white transition-colors">Mojang Samples (GitHub)</a>
                </li>
                 <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <a href="https://wiki.bedrock.dev/" target="_blank" className="hover:text-white transition-colors">bedrock.dev Wiki</a>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
