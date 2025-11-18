import React, { useState } from 'react';

export const MolangView = () => {
    const [expression, setExpression] = useState("query.health / 20");
    return (
        <div className="max-w-4xl mx-auto bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4">MoLang Quick Test</h3>
            <input 
                type="text" 
                value={expression} 
                onChange={e => setExpression(e.target.value)} 
                className="w-full bg-slate-900 text-white p-4 rounded-lg font-mono border border-slate-600 mb-4"
            />
            <div className="text-emerald-400 font-mono">Result: [Simulated Value]</div>
        </div>
    );
}
