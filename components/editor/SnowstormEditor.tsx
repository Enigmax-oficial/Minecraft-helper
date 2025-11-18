
import React, { useState, useEffect, useRef } from 'react';
import Editor, { loader } from '@monaco-editor/react';

// Initialize Monaco
loader.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs' } });

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
    color: string;
}

const ParticleRenderer = ({ code }: { code: string }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const requestRef = useRef<number>(0);
    const particlesRef = useRef<Particle[]>([]);
    
    // Parsed Config
    const configRef = useRef<any>({});

    useEffect(() => {
        try {
            const json = JSON.parse(code);
            // Basic extraction of particle settings from standard Bedrock format
            const components = json?.particle_effect?.components || {};
            
            configRef.current = {
                rate: components["minecraft:emitter_rate_steady"]?.spawn_rate || 10,
                maxParticles: components["minecraft:emitter_rate_steady"]?.max_particles || 100,
                lifetime: components["minecraft:particle_lifetime_expression"]?.max_lifetime || 1,
                size: (components["minecraft:particle_appearance_billboard"]?.size?.[0] || 0.1) * 50, // Scale up for canvas
                speedY: (components["minecraft:particle_motion_dynamic"]?.linear_acceleration?.[1] || 0) * 0.5,
                color: '#3b82f6' // Default blue for Snowstorm
            };
        } catch (e) {
            // Ignore parse errors in render loop
        }
    }, [code]);

    const spawnParticle = (w: number, h: number) => {
        const cfg = configRef.current;
        return {
            x: w / 2,
            y: h / 2,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: cfg.lifetime * 60, // 60fps approx
            maxLife: cfg.lifetime * 60,
            size: cfg.size || 5,
            color: cfg.color
        };
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let frameCount = 0;

        const animate = () => {
            const width = canvas.width;
            const height = canvas.height;
            const cfg = configRef.current;

            // Clear
            ctx.clearRect(0, 0, width, height);
            
            // Spawn
            if (particlesRef.current.length < (cfg.maxParticles || 100)) {
                // Rough spawn rate limiter
                if (frameCount % Math.max(1, Math.floor(60 / (cfg.rate || 10))) === 0) {
                    particlesRef.current.push(spawnParticle(width, height));
                }
            }

            // Update & Draw
            particlesRef.current.forEach((p, i) => {
                p.life--;
                p.x += p.vx;
                p.y += p.vy - (cfg.speedY || 0); // Negative gravity for "up" if acceleration is positive
                
                // Simple fade out
                const alpha = Math.max(0, p.life / p.maxLife);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = alpha;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // Reset global alpha
                ctx.globalAlpha = 1;
            });

            // Cleanup dead particles
            particlesRef.current = particlesRef.current.filter(p => p.life > 0);

            frameCount++;
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, []);

    return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#111]">
            <div className="absolute inset-0 grid grid-cols-[40px_40px] opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>
            <canvas 
                ref={canvasRef} 
                width={600} 
                height={600} 
                className="border border-slate-700 rounded-full bg-black/50 shadow-[0_0_50px_rgba(59,130,246,0.2)]"
            />
             <div className="absolute bottom-8 text-slate-500 font-mono text-xs">
                Simple Preview Renderer
            </div>
        </div>
    );
};


interface SnowstormEditorProps {
    projectId?: string;
    initialCode: string;
    onSave: (code: string) => void;
}

export default function SnowstormEditor({ projectId, initialCode, onSave }: SnowstormEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [isSaving, setIsSaving] = useState(false);

  // Auto-save Debounce
  useEffect(() => {
    const timer = setTimeout(() => {
        if (code !== initialCode) {
            handleSave();
        }
    }, 2000);
    return () => clearTimeout(timer);
  }, [code]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
        await onSave(code);
        setTimeout(() => setIsSaving(false), 500);
    } catch (e) {
        setIsSaving(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* LEFT: Code Editor */}
      <div className="w-1/2 border-r border-blue-900/30 flex flex-col bg-[#0a0a0a] z-10 shadow-[10px_0_20px_rgba(0,0,0,0.5)]">
        <div className="h-12 bg-[#111] border-b border-blue-900/20 flex items-center px-4 justify-between">
            <div className="flex items-center gap-3">
                <h2 className="font-bold text-blue-500 tracking-wider flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                    SNOWSTORM
                </h2>
                <span className="text-xs text-gray-600 px-2 py-1 bg-gray-900 rounded border border-gray-800">
                    {projectId ? `ID: ${projectId.split('-')[0]}...` : 'Unsaved'}
                </span>
            </div>
            
            <div className="flex items-center gap-2">
                {isSaving ? (
                    <span className="text-xs text-blue-500 animate-pulse">Saving...</span>
                ) : (
                    <button onClick={handleSave} className="text-xs text-gray-500 hover:text-blue-400">
                        Saved
                    </button>
                )}
            </div>
        </div>
        <div className="flex-1 relative">
            <Editor
                height="100%"
                defaultLanguage="json"
                value={code}
                onChange={(val) => setCode(val || '')}
                theme="vs-dark"
                options={{
                    minimap: { enabled: false },
                    fontSize: 13,
                    fontFamily: "'Fira Code', monospace",
                    padding: { top: 20 },
                    lineNumbers: 'on',
                    renderLineHighlight: 'gutter',
                    smoothScrolling: true
                }}
            />
        </div>
      </div>

      {/* RIGHT: Visualizer */}
      <div className="flex-1 relative overflow-hidden bg-black">
        <ParticleRenderer code={code} />
      </div>
    </div>
  );
}
