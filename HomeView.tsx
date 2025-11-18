import React from 'react';
import { Card } from './components';

export const HomeView = () => (
  <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
    <div className="bg-gradient-to-r from-emerald-900 to-slate-900 p-8 rounded-2xl border border-emerald-800/50 shadow-2xl">
      <h1 className="text-4xl font-bold text-white mb-2">Bedrock Dev Companion</h1>
      <p className="text-emerald-100 text-lg">Interactive utilities for Minecraft Bedrock Edition creators.</p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <Card title="JSON UI Engine">
        <p className="mb-4">
            Manage your UI projects. The editor now runs in a separate, high-performance window to keep your workflow smooth.
        </p>
        <div className="flex items-center gap-2 text-sm text-emerald-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span>3D Holographic Preview Enabled</span>
        </div>
      </Card>

      <Card title="MoLang Queries">
        <p className="mb-4">
          Test Molang logic in real-time with visual feedback.
        </p>
        <div className="flex items-center gap-2 text-sm text-emerald-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>Live Evaluation</span>
        </div>
      </Card>
    </div>
  </div>
);
