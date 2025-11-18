
import React, { useState, useEffect, useRef } from 'react';
import Editor, { loader } from '@monaco-editor/react';

// Initialize Monaco
loader.config({ paths: { vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.44.0/min/vs' } });

// --- Types ---

interface ControlData {
  type?: string;
  size?: [number | string, number | string];
  offset?: [number, number];
  anchor_from?: string;
  anchor_to?: string;
  layer?: number;
  color?: [number, number, number];
  alpha?: number;
  text?: string;
  controls?: Record<string, ControlData>[];
  [key: string]: any;
}

interface EditorState {
  rotationX: number;
  rotationY: number;
  zoom: number;
  layerSpacing: number;
  wireframe: boolean;
  isDragging: boolean;
}

// --- 3D Rendering Logic ---

const getBedrockStyle = (data: ControlData, layerSpacing: number): React.CSSProperties => {
  const style: React.CSSProperties = {
    position: 'absolute',
    transformStyle: 'preserve-3d',
  };

  const from = data.anchor_from || 'top_left';
  const to = data.anchor_to || 'top_left';

  switch (to) {
    case 'top_left': style.top = '0%'; style.left = '0%'; break;
    case 'top_middle': style.top = '0%'; style.left = '50%'; break;
    case 'top_right': style.top = '0%'; style.left = '100%'; break;
    case 'left_middle': style.top = '50%'; style.left = '0%'; break;
    case 'center': style.top = '50%'; style.left = '50%'; break;
    case 'right_middle': style.top = '50%'; style.left = '100%'; break;
    case 'bottom_left': style.top = '100%'; style.left = '0%'; break;
    case 'bottom_middle': style.top = '100%'; style.left = '50%'; break;
    case 'bottom_right': style.top = '100%'; style.left = '100%'; break;
    default: style.top = '0%'; style.left = '0%';
  }

  let xTrans = 0;
  let yTrans = 0;
  if (from.includes('middle') || from === 'center') xTrans = -50;
  if (from.includes('right')) xTrans = -100;
  if (from.includes('middle') && !from.includes('top') && !from.includes('bottom')) yTrans = -50;
  if (from === 'center') yTrans = -50;
  if (from.includes('bottom')) yTrans = -100;

  const offset = data.offset || [0, 0];
  const zPos = (data.layer || 0) * layerSpacing;

  style.transform = `translate(calc(${xTrans}% + ${offset[0]}px), calc(${yTrans}% + ${offset[1]}px)) translateZ(${zPos}px)`;

  if (data.size) {
    const [w, h] = data.size;
    style.width = typeof w === 'number' ? `${w}px` : w;
    style.height = typeof h === 'number' ? `${h}px` : h;
  } else if (data.type === 'label') {
    style.width = 'max-content';
    style.height = 'max-content';
  } else {
    style.width = '100%';
    style.height = '100%';
  }

  if (data.alpha !== undefined) style.opacity = data.alpha;
  
  return style;
};

const ControlRenderer: React.FC<{ 
    name: string; 
    data: ControlData; 
    layerSpacing: number; 
    wireframe: boolean;
    depth?: number;
}> = ({ 
    name, 
    data, 
    layerSpacing, 
    wireframe,
    depth = 0 
}) => {
  const style = getBedrockStyle(data, layerSpacing);

  let bg = 'transparent';
  let textColor = '#fff';
  let border = wireframe ? '1px solid rgba(0, 255, 255, 0.3)' : 'none';

  if (data.color) {
    const [r, g, b] = data.color;
    const a = data.alpha ?? 1;
    const rgba = `rgba(${r*255}, ${g*255}, ${b*255}, ${a})`;
    if (data.type === 'label') textColor = rgba;
    else bg = rgba;
  }

  if (data.type === 'label') {
      style.color = textColor;
      style.fontFamily = 'Minecraft, monospace';
      style.textShadow = '2px 2px 0px #000';
      style.whiteSpace = 'pre';
  } else {
      style.backgroundColor = bg;
  }

  style.border = border;
  const [hover, setHover] = useState(false);

  return (
    <div 
      className={`transition-colors duration-200 ${hover ? 'ring-2 ring-emerald-400 z-[9999]' : ''}`}
      style={style}
      onMouseEnter={(e) => { e.stopPropagation(); setHover(true); }}
      onMouseLeave={() => setHover(false)}
      title={`${name} (Layer: ${data.layer || 0})`}
    >
      {data.text && <span>{data.text}</span>}
      {data.controls && data.controls.map((c, idx) => {
        const key = Object.keys(c)[0];
        return (
          <ControlRenderer 
            key={`${key}-${idx}`} 
            name={key} 
            data={c[key]} 
            layerSpacing={layerSpacing}
            wireframe={wireframe}
            depth={depth + 1}
          />
        );
      })}
      {(wireframe || hover) && (
          <div className="absolute -top-4 left-0 text-[8px] bg-black/80 text-emerald-400 px-1 rounded whitespace-nowrap pointer-events-none border border-emerald-900">
              {name} {data.layer ? `(L:${data.layer})` : ''}
          </div>
      )}
      {layerSpacing > 5 && data.layer && data.layer > 0 && (
          <div 
            className="absolute top-0 left-0 w-px bg-emerald-500/20 pointer-events-none origin-top"
            style={{ 
                height: `${data.layer * layerSpacing}px`, 
                transform: `translateZ(-${data.layer * layerSpacing}px) rotateX(-90deg)`,
                transformOrigin: 'top center'
            }} 
          />
      )}
    </div>
  );
};

// --- Main Editor Component ---

interface JsonUiEditorProps {
    projectId?: string;
    initialCode: string;
    onSave: (code: string) => void;
}

export default function JsonUiEditor({ projectId, initialCode, onSave }: JsonUiEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [parsed, setParsed] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [state, setState] = useState<EditorState>({
    rotationX: 20,
    rotationY: -15,
    zoom: 1,
    layerSpacing: 15,
    wireframe: false,
    isDragging: false
  });

  const viewportRef = useRef<HTMLDivElement>(null);
  const lastMousePos = useRef({ x: 0, y: 0 });

  // Parse Effect
  useEffect(() => {
    try {
      const result = JSON.parse(code);
      setParsed(result);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }, [code]);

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
        // Small delay to show spinner
        setTimeout(() => setIsSaving(false), 500);
    } catch (e) {
        setIsSaving(false);
    }
  };

  // Mouse Controls
  const handleMouseDown = (e: React.MouseEvent) => {
    setState(prev => ({ ...prev, isDragging: true }));
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!state.isDragging) return;
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    
    setState(prev => ({
        ...prev,
        rotationY: prev.rotationY + dx * 0.5,
        rotationX: Math.max(-90, Math.min(90, prev.rotationX - dy * 0.5))
    }));
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setState(prev => ({ ...prev, isDragging: false }));
  };

  const handleWheel = (e: React.WheelEvent) => {
      const delta = e.deltaY * -0.001;
      setState(prev => ({ ...prev, zoom: Math.max(0.2, Math.min(3, prev.zoom + delta)) }));
  };

  const rootKey = parsed ? Object.keys(parsed).find(k => k !== 'namespace') : null;

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* LEFT: Code Editor */}
      <div className="w-1/3 border-r border-emerald-900/30 flex flex-col bg-[#0a0a0a] z-10 shadow-[10px_0_20px_rgba(0,0,0,0.5)]">
        <div className="h-12 bg-[#111] border-b border-emerald-900/20 flex items-center px-4 justify-between">
            <div className="flex items-center gap-3">
                <h2 className="font-bold text-emerald-500 tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    EDITOR
                </h2>
                <span className="text-xs text-gray-600 px-2 py-1 bg-gray-900 rounded border border-gray-800">
                    {projectId ? `ID: ${projectId.split('-')[0]}...` : 'Unsaved'}
                </span>
            </div>
            
            <div className="flex items-center gap-2">
                {isSaving ? (
                    <span className="text-xs text-emerald-500 animate-pulse">Saving...</span>
                ) : (
                    <button onClick={handleSave} className="text-xs text-gray-500 hover:text-emerald-400">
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
            {error && (
                <div className="absolute bottom-4 left-4 right-4 bg-red-900/90 text-red-100 p-3 rounded border border-red-500/50 text-xs font-mono shadow-lg backdrop-blur-sm">
                    ERROR: {error}
                </div>
            )}
        </div>
      </div>

      {/* RIGHT: 3D Viewport */}
      <div 
        className="flex-1 relative overflow-hidden cursor-move bg-gradient-to-br from-[#050505] to-[#0f172a]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        ref={viewportRef}
      >
        {/* 3D Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
                transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
                transformOrigin: 'center top'
            }}
        />

        {/* HUD Overlay Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-4 p-4 bg-black/60 backdrop-blur-md border border-emerald-500/30 rounded-xl w-64 z-50 transition-all hover:bg-black/80">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2 border-b border-emerald-900/50 pb-2">
                Viewport Controls
            </h3>
            
            <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-400 uppercase">
                    <span>Layer Explode</span>
                    <span>{state.layerSpacing}px</span>
                </div>
                <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={state.layerSpacing}
                    onChange={(e) => setState(s => ({...s, layerSpacing: parseInt(e.target.value)}))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
            </div>

            <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-400 uppercase">
                    <span>Zoom</span>
                    <span>{state.zoom.toFixed(1)}x</span>
                </div>
                <input 
                    type="range" 
                    min="0.2" 
                    max="3" 
                    step="0.1"
                    value={state.zoom}
                    onChange={(e) => setState(s => ({...s, zoom: parseFloat(e.target.value)}))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
            </div>

            <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] text-gray-400 uppercase">Wireframe Mode</span>
                <button 
                    onClick={() => setState(s => ({...s, wireframe: !s.wireframe}))}
                    className={`w-10 h-5 rounded-full transition-colors relative ${state.wireframe ? 'bg-emerald-600' : 'bg-gray-700'}`}
                >
                    <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${state.wireframe ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
            </div>

            <button 
                onClick={() => setState(s => ({...s, rotationX: 20, rotationY: -15, zoom: 1, layerSpacing: 15}))}
                className="mt-2 text-[10px] py-1 border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 rounded uppercase tracking-wider"
            >
                Reset View
            </button>
        </div>

        {/* The 3D Stage */}
        <div 
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ perspective: '1200px' }}
        >
            <div 
                className="relative w-[640px] h-[360px] transition-transform duration-75 ease-out pointer-events-auto"
                style={{
                    transform: `scale(${state.zoom}) rotateX(${state.rotationX}deg) rotateY(${state.rotationY}deg)`,
                    transformStyle: 'preserve-3d'
                }}
            >
                {/* Screen Frame (The "Monitor") */}
                <div className="absolute inset-0 border-2 border-emerald-500/20 bg-emerald-900/5 shadow-[0_0_50px_rgba(16,185,129,0.1)] rounded-lg backdrop-blur-[1px]" 
                     style={{ transform: 'translateZ(-10px)' }}
                />
                
                {/* Center Pivot Dot */}
                <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-emerald-500 rounded-full opacity-50" />

                {/* The Actual UI Content */}
                {rootKey && parsed && parsed[rootKey] ? (
                     <ControlRenderer 
                        name={rootKey} 
                        data={parsed[rootKey]} 
                        layerSpacing={state.layerSpacing}
                        wireframe={state.wireframe}
                     />
                ) : (
                    <div className="flex items-center justify-center h-full text-emerald-500/50 font-mono uppercase tracking-widest">
                        No Active UI Signal
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
