
import React from 'react';
import { Card } from '../components/Card';

export const HomeView = () => (
  <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
    <div className="bg-gradient-to-r from-emerald-900 to-slate-900 p-8 rounded-2xl border border-emerald-800/50 shadow-2xl">
      <h1 className="text-4xl font-bold text-white mb-2">Bedrock Dev Companion</h1>
      <p className="text-emerald-100 text-lg">Interactive utilities for Minecraft Bedrock Edition creators.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <Card title="JSON UI Engine">
        <p className="mb-4">
            Design and preview Bedrock UI interfaces. Features a multi-window workflow and real-time holographic layout preview.
        </p>
        <div className="flex items-center gap-2 text-sm text-emerald-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span>3D Holographic Preview</span>
        </div>
      </Card>

      <Card title="Snowstorm Particles">
        <p className="mb-4">
            Create and visualize Minecraft particles. Edit Emitters, lifetimes, and shapes with a live particle simulation.
        </p>
        <div className="flex items-center gap-2 text-sm text-blue-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            <span>Live Simulation</span>
        </div>
      </Card>

      <Card title="MoLang Queries">
        <p className="mb-4">
          Test Molang logic in real-time against a simulated entity context with visual feedback.
        </p>
        <div className="flex items-center gap-2 text-sm text-purple-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>Real-time Eval</span>
        </div>
      </Card>
    </div>
  </div>
);
