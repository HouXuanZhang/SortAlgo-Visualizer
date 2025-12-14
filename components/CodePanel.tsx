import React, { useEffect, useRef } from 'react';
import { ALGO_INFO } from '../constants';
import { AlgorithmType } from '../types';

interface CodePanelProps {
  algorithm: AlgorithmType;
  currentLine: number;
  description: string;
}

const CodePanel: React.FC<CodePanelProps> = ({ algorithm, currentLine, description }) => {
  const info = ALGO_INFO[algorithm];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to keep highlighted line in view if possible
    if(scrollRef.current) {
        // simple logic: scroll into view
    }
  }, [currentLine]);

  return (
    <div className="flex flex-col h-full bg-viz-panel border-t md:border-t-0 md:border-l border-gray-700 shadow-xl w-full md:w-80 transition-all">
      {/* Header / Status */}
      <div className="p-4 bg-gray-800 border-b border-gray-700">
        <h2 className="text-lg font-bold text-blue-400 mb-1">{info.name}</h2>
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">{info.description}</p>
        
        <div className="bg-gray-900 rounded p-3 border border-gray-700 min-h-[60px] flex items-center">
            <span className="text-sm text-yellow-300 font-mono animate-pulse">
                {description || "Ready to sort..."}
            </span>
        </div>
      </div>

      {/* Code View */}
      <div className="flex-1 overflow-auto p-4 font-mono text-xs md:text-sm" ref={scrollRef}>
        {info.code.map((line, idx) => (
          <div 
            key={idx}
            className={`px-2 py-1.5 rounded transition-colors duration-200 ${
              idx === currentLine 
                ? 'bg-blue-600 text-white font-bold border-l-4 border-yellow-400' 
                : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <span className="mr-3 text-gray-600 select-none text-[10px]">{idx + 1}</span>
            {line}
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="p-3 bg-gray-900 border-t border-gray-700 text-[10px] flex justify-between gap-1 flex-wrap">
          <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-sm"></div> Default</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 bg-yellow-500 rounded-sm"></div> Compare</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-sm"></div> Swap/Write</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-sm"></div> Sorted</div>
      </div>
    </div>
  );
};

export default CodePanel;