import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AlgorithmType, TraceStep, BarStatus } from './types';
import { COLORS } from './constants';
import { generateTrace } from './services/sortingAlgorithms';
import Controls from './components/Controls';
import CodePanel from './components/CodePanel';
import Bar2D from './components/Bar2D';

const App: React.FC = () => {
  // --- State ---
  const [arraySize, setArraySize] = useState<number>(20);
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmType>(AlgorithmType.Bubble);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(100); // ms delay
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);
  
  // The Trace System
  const [initialArray, setInitialArray] = useState<number[]>([]);
  const [trace, setTrace] = useState<TraceStep[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);

  // --- Refs ---
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // --- Initialization ---
  const generateRandomArray = useCallback((size: number) => {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 50) + 5);
  }, []);

  // Initialize data on load or size change
  useEffect(() => {
    const newArr = generateRandomArray(arraySize);
    setInitialArray(newArr);
    resetVisualization(newArr, selectedAlgo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arraySize]);

  // Handle Algorithm Change
  useEffect(() => {
    resetVisualization(initialArray, selectedAlgo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAlgo]);

  const resetVisualization = (arr: number[], algo: AlgorithmType) => {
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    
    // Generate full trace
    const newTrace = generateTrace(algo, arr);
    setTrace(newTrace);
    setCurrentStep(0);
  };

  // --- Playback Logic ---
  const stepForward = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev < trace.length - 1) return prev + 1;
      setIsPlaying(false);
      return prev;
    });
  }, [trace.length]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setTimeout(() => {
        stepForward();
      }, playbackSpeed);
    } else if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    return () => {
        if(timerRef.current) clearTimeout(timerRef.current);
    }
  }, [isPlaying, currentStep, playbackSpeed, stepForward]);

  // --- Handlers ---
  const handleCustomInput = (input: string) => {
    const nums = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (nums.length > 0) {
      setArraySize(nums.length);
      setInitialArray(nums);
      resetVisualization(nums, selectedAlgo);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  // --- Derived State for Rendering ---
  const currentTraceStep = trace[currentStep] || { 
      array: initialArray, 
      compareIndices: [], 
      swapIndices: [], 
      sortedIndices: [], 
      description: "Ready", 
      codeLine: -1 
  };

  const { array, compareIndices, swapIndices, sortedIndices, description, codeLine } = currentTraceStep;

  // Calculate colors for each bar
  const getBarColor = (index: number) => {
    if (sortedIndices.includes(index)) return COLORS[BarStatus.Sorted];
    if (swapIndices.includes(index)) return COLORS[BarStatus.Swap];
    if (compareIndices.includes(index)) return COLORS[BarStatus.Compare];
    return COLORS[BarStatus.Default];
  };

  const maxVal = Math.max(...initialArray, 1);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-viz-bg overflow-hidden font-sans">
      
      {/* LEFT: 2D Visualization Area */}
      <div className="relative flex-1 h-[60vh] md:h-full order-1 md:order-1 flex flex-col">
        
        {/* Header / Status Overlay */}
        <div className="absolute top-4 left-4 z-10 w-auto max-w-[80%]">
           <div className="bg-slate-800/80 backdrop-blur-md text-white p-4 rounded-xl border border-slate-700 shadow-xl">
             <div className="flex items-center gap-3 mb-1">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">STATUS</span>
             </div>
             <div className="font-mono text-sm leading-tight text-blue-100 min-h-[1.25em]">{description}</div>
           </div>
        </div>

        {/* Visualization Container */}
        <div className="flex-1 flex items-end justify-center px-4 pb-24 md:pb-32 pt-20 w-full overflow-hidden">
            <div className="flex items-end justify-center w-full max-w-5xl h-full gap-0.5">
                {array.map((val, idx) => (
                    <Bar2D 
                        key={idx}
                        value={val}
                        maxVal={maxVal}
                        widthPercent={100 / array.length}
                        color={getBarColor(idx)}
                        valLabel={array.length < 25}
                    />
                ))}
            </div>
        </div>

        {/* Controls Overlay */}
        <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-[95%] md:w-[600px] z-20 transition-all duration-300 ${showControls ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="relative">
             <Controls 
                isPlaying={isPlaying}
                onPlay={() => { if(currentStep >= trace.length - 1) handleReset(); setIsPlaying(true); }}
                onPause={() => setIsPlaying(false)}
                onReset={handleReset}
                onStepForward={stepForward}
                onStepBackward={() => setCurrentStep(c => Math.max(0, c - 1))}
                selectedAlgo={selectedAlgo}
                onAlgoChange={setSelectedAlgo}
                speed={playbackSpeed}
                onSpeedChange={setPlaybackSpeed}
                arraySize={arraySize}
                onSizeChange={setArraySize}
                onCustomInput={handleCustomInput}
                progress={(currentStep / Math.max(1, trace.length - 1)) * 100}
             />
             {/* Hide Button (Close icon inside the panel) */}
             <button 
                onClick={() => setShowControls(false)}
                className="absolute -top-3 -right-3 bg-slate-700 hover:bg-slate-600 text-gray-300 rounded-full p-1.5 shadow-lg border border-slate-600 transition-colors"
                title="Hide Controls"
             >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
             </button>
          </div>
        </div>

        {/* Show Controls Trigger (When hidden) */}
        {!showControls && (
            <button
                onClick={() => setShowControls(true)}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 transition-all z-20 font-medium text-sm animate-bounce-subtle"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                Show Controls
            </button>
        )}
      </div>

      {/* RIGHT: Code Panel */}
      <div className="w-full md:w-80 lg:w-96 h-[35vh] md:h-full z-20 order-2 md:order-2 flex-shrink-0 border-t md:border-t-0 md:border-l border-slate-700 shadow-2xl relative">
        <CodePanel 
          algorithm={selectedAlgo} 
          currentLine={codeLine} 
          description={description}
        />
      </div>
    </div>
  );
};

export default App;