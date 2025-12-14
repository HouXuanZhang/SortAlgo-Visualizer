import React from 'react';

interface Bar2DProps {
  value: number;
  maxVal: number;
  widthPercent: number;
  color: string;
  valLabel?: boolean;
}

const Bar2D: React.FC<Bar2DProps> = ({ value, maxVal, widthPercent, color, valLabel }) => {
  const heightPercent = Math.max((value / maxVal) * 100, 1); // Ensure at least 1% height visibility

  return (
    <div 
      className="flex flex-col justify-end items-center transition-all duration-300 ease-in-out relative group"
      style={{ 
        width: `${widthPercent}%`, 
        height: '100%',
        margin: '0 1px' // small gap
      }}
    >
      <div 
        className="w-full rounded-t-sm shadow-md transition-all duration-200"
        style={{ 
          height: `${heightPercent}%`, 
          backgroundColor: color,
        }}
      >
        {/* Optional: Hover tooltip */}
        <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap z-50">
            Value: {value}
        </div>
      </div>
      
      {/* Value Label below bar if enough space */}
      {valLabel && (
          <div className="absolute top-full mt-1 text-[10px] text-gray-400 font-mono hidden md:block">
              {value}
          </div>
      )}
    </div>
  );
};

export default Bar2D;