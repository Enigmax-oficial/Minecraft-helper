import React, { useState, useEffect } from 'react';

export const MolangView = () => {
    const [expression, setExpression] = useState("query.health / 20");
    const [result, setResult] = useState<string>("");
    const [context, setContext] = useState<Record<string, any>>({
        'query.health': 15,
        'query.is_sneaking': 1,
        'query.time': 1200,
        'variable.t': 0
    });

    // Simulate a ticking clock
    useEffect(() => {
        const interval = setInterval(() => {
            setContext(prev => ({
                ...prev,
                'variable.t': parseFloat((Date.now() / 1000).toFixed(2)),
                'math.sin(variable.t)': Math.sin(Date.now() / 1000).toFixed(3)
            }));
        }, 100);
        return () => clearInterval(interval);
    }, []);

    // Evaluate Expression
    useEffect(() => {
        try {
            let evalStr = expression;
            
            // Very naive Molang replacements for simulation
            // Supports basic query.var -> value replacement
            Object.keys(context).forEach(key => {
                // Simple replacement for simulation purposes
                evalStr = evalStr.split(key).join(context[key].toString());
            });

            // Support standard math
            evalStr = evalStr.replace(/math\./g, 'Math.');

            // Safe eval
            // eslint-disable-next-line no-new-func
            const val = new Function(`return ${evalStr}`)();
            
            if (typeof val === 'number') {
                setResult(val.toFixed(3));
            } else {
                setResult(String(val));
            }
        } catch (e) {
            setResult("Error");
        }
    }, [expression, context]);

    const updateContext = (key: string, val: string) => {
        setContext(prev => ({ ...prev, [key]: parseFloat(val) || 0 }));
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M12 17h.01M15 17h.01M9 11h6v2H9z"></path></svg>
                    MoLang Scratchpad
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                    Test your Molang expressions against simulated context values. 
                    Use <code className="bg-slate-900 px-1 rounded text-emerald-400">variable.t</code> for time-based animations.
                </p>
                <div className="relative">
                    <input 
                        type="text" 
                        value={expression} 
                        onChange={e => setExpression(e.target.value)} 
                        className="w-full bg-slate-900 text-white p-4 rounded-lg font-mono border border-slate-600 mb-4 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        placeholder="e.g. query.health / 20"
                    />
                    <div className="absolute right-4 top-4 text-slate-500 text-xs">Expression</div>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-emerald-900/30 flex items-center justify-between">
                    <span className="text-slate-400 font-mono text-sm">Result:</span>
                    <span className={`font-mono text-xl font-bold ${result === 'Error' ? 'text-red-400' : 'text-emerald-400'}`}>
                        {result}
                    </span>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                    <h4 className="font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Simulation Context</h4>
                    <div className="space-y-3">
                        {Object.entries(context).map(([key, val]) => (
                            <div key={key} className="flex items-center justify-between group">
                                <label className="text-xs font-mono text-slate-400">{key}</label>
                                {key === 'variable.t' || key.startsWith('math.') ? (
                                    <span className="text-xs font-mono text-emerald-500 animate-pulse">{val}</span>
                                ) : (
                                    <input 
                                        type="number" 
                                        value={val} 
                                        onChange={(e) => updateContext(key, e.target.value)}
                                        className="w-20 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-right text-xs text-white focus:border-emerald-500 outline-none"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-700">
                        <button 
                            onClick={() => setContext(prev => ({ ...prev, 'variable.new_var': 0 }))}
                            className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                        >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                            Add Variable
                        </button>
                    </div>
                </div>

                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
                    <h4 className="font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">Common Functions</h4>
                    <div className="grid grid-cols-2 gap-2">
                        {['math.sin(x)', 'math.cos(x)', 'math.abs(x)', 'math.clamp(x, min, max)', 'math.lerp(a, b, t)', 'math.mod(x, y)'].map(fn => (
                            <button 
                                key={fn}
                                onClick={() => setExpression(fn)}
                                className="text-left text-xs font-mono text-slate-400 hover:bg-slate-700 p-2 rounded transition-colors truncate"
                                title={fn}
                            >
                                {fn}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}