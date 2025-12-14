import React from 'react';
import { AlgorithmType } from '../types';

interface ControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void; // Optional if needed
  selectedAlgo: AlgorithmType;
  onAlgoChange: (algo: AlgorithmType) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  arraySize: number;
  onSizeChange: (size: number) => void;
  onCustomInput: (input: string) => void;
  progress: number;
}

const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  onPlay,
  onPause,
  onReset,
  onStepForward,
  selectedAlgo,
  onAlgoChange,
  speed,
  onSpeedChange,
  arraySize,
  onSizeChange,
  onCustomInput,
  progress
}) => {
  return (
    <div className="bg-viz-panel p-4 rounded-xl shadow-2xl border border-gray-700 flex flex-col gap-4 text-sm backdrop-blur-md bg-opacity-90">
      
      {/* Top Row: Playback & Progress */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
           <button 
             onClick={onReset}
             className="p-2 hover:bg-gray-600 rounded text-gray-300 transition"
             title="Reset"
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 3v9h9"/></svg>
           </button>
           
           {!isPlaying ? (
             <button 
               onClick={onPlay}
               className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition shadow-lg shadow-blue-500/20"
               title="Play"
             >
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
             </button>
           ) : (
             <button 
               onClick={onPause}
               className="p-2 bg-yellow-600 hover:bg-yellow-500 text-white rounded-full transition shadow-lg shadow-yellow-500/20"
               title="Pause"
             >
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
             </button>
           )}

           <button 
             onClick={onStepForward}
             disabled={isPlaying}
             className="p-2 hover:bg-gray-600 rounded text-gray-300 transition disabled:opacity-50"
             title="Next Step"
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
           </button>
        </div>

        {/* Algorithm Selector */}
        <div className="flex-1">
          <select 
            value={selectedAlgo}
            onChange={(e) => onAlgoChange(e.target.value as AlgorithmType)}
            className="w-full bg-gray-800 text-white border border-gray-600 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {Object.values(AlgorithmType).map((algo) => (
              <option key={algo} value={algo}>{algo}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="h-px bg-gray-700 my-1"></div>

      {/* Sliders Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Speed */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Speed</span>
            <span>{Math.round((1000/speed))} ops/sec</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="1000" 
            step="10" 
            value={1010 - speed} 
            onChange={(e) => onSpeedChange(1010 - parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>

        {/* Size */}
        <div className="flex flex-col gap-1">
           <div className="flex justify-between text-xs text-gray-400">
            <span>Array Size</span>
            <span>{arraySize}</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="50" 
            value={arraySize}
            onChange={(e) => onSizeChange(parseInt(e.target.value))}
            disabled={isPlaying}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-50"
          />
        </div>
      </div>

       {/* Custom Input */}
       <div className="flex flex-col gap-1">
           <span className="text-xs text-gray-400">Custom Data (CSV)</span>
           <div className="flex gap-2">
             <input
               type="text"
               placeholder="10, 5, 8, 3..."
               className="flex-1 bg-gray-800 text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 outline-none"
               onKeyDown={(e) => {
                 if (e.key === 'Enter') {
                   onCustomInput(e.currentTarget.value);
                   e.currentTarget.value = '';
                 }
               }}
             />
             <button 
               className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded"
               onClick={() => {
                 const input = document.querySelector<HTMLInputElement>('input[type="text"]');
                 if(input) {
                    onCustomInput(input.value);
                    input.value = '';
                 }
               }}
             >
               Set
             </button>
           </div>
       </div>
    </div>
  );
};

export default Controls;