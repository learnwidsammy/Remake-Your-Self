/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useRef, useEffect } from 'react';
import { RotateCcwIcon, ZoomInIcon, ZoomOutIcon, ZoomResetIcon } from './icons';
import Spinner from './Spinner';
import { AnimatePresence, motion } from 'framer-motion';

interface CanvasProps {
  displayImageUrl: string | null;
  onStartOver: () => void;
  isLoading: boolean;
  loadingMessage: string;
}

const Canvas: React.FC<CanvasProps> = ({ displayImageUrl, onStartOver, isLoading, loadingMessage }) => {
  const [scale, setScale] = useState(1);
  const constraintsRef = useRef(null);

  useEffect(() => {
    // Reset zoom when the image URL changes (e.g., new outfit or pose)
    setScale(1);
  }, [displayImageUrl]);

  const handleStartOver = () => {
    setScale(1);
    onStartOver();
  }

  return (
    <div ref={constraintsRef} className="w-full h-full flex items-center justify-center p-4 relative overflow-hidden group">
      {/* Start Over Button */}
      <button 
          onClick={handleStartOver}
          className="absolute top-4 left-4 z-30 flex items-center justify-center text-center bg-white/60 dark:bg-gray-950/60 border border-gray-300/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-200 font-semibold py-2 px-4 rounded-full transition-all duration-200 ease-in-out hover:bg-white hover:border-gray-400 dark:hover:bg-gray-900 dark:hover:border-gray-600 active:scale-95 text-sm backdrop-blur-sm"
      >
          <RotateCcwIcon className="w-4 h-4 mr-2" />
          Start Over
      </button>
      
      {/* Zoom Controls */}
      {displayImageUrl && !isLoading && (
        <div className="absolute bottom-28 md:bottom-6 right-4 z-30 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <button 
              onClick={() => setScale(s => Math.min(s + 0.2, 3))} 
              aria-label="Zoom in"
              className="p-2 rounded-full bg-white/60 dark:bg-gray-950/60 backdrop-blur-md border border-gray-300/50 dark:border-gray-700/50 hover:bg-white/80 dark:hover:bg-gray-900 active:scale-90 transition-all"
            >
              <ZoomInIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" />
            </button>
            <button 
              onClick={() => setScale(s => Math.max(s - 0.2, 0.5))} 
              aria-label="Zoom out"
              className="p-2 rounded-full bg-white/60 dark:bg-gray-950/60 backdrop-blur-md border border-gray-300/50 dark:border-gray-700/50 hover:bg-white/80 dark:hover:bg-gray-900 active:scale-90 transition-all"
            >
              <ZoomOutIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" />
            </button>
             <button 
              onClick={() => setScale(1)} 
              aria-label="Reset zoom"
              className="p-2 rounded-full bg-white/60 dark:bg-gray-950/60 backdrop-blur-md border border-gray-300/50 dark:border-gray-700/50 hover:bg-white/80 dark:hover:bg-gray-900 active:scale-90 transition-all disabled:opacity-50"
              disabled={scale === 1}
            >
              <ZoomResetIcon className="w-5 h-5 text-gray-800 dark:text-gray-200" />
            </button>
        </div>
      )}


      {/* Image Display or Placeholder */}
      <div className="relative w-full h-full flex items-center justify-center">
        {displayImageUrl ? (
          <motion.img
            key={displayImageUrl} // Use key to force re-render and trigger animation on image change
            src={displayImageUrl}
            alt="Virtual try-on model"
            className="max-w-full max-h-full object-contain cursor-grab active:cursor-grabbing rounded-lg"
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.1}
            style={{ scale }}
            animate={{ scale: scale }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onWheel={(event) => {
              if (isLoading) return;
              const newScale = scale - event.deltaY * 0.001;
              setScale(Math.min(Math.max(0.5, newScale), 3));
            }}
          />
        ) : (
            <div className="w-[400px] h-[600px] bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col items-center justify-center">
              <Spinner />
              <p className="text-md font-serif text-gray-600 dark:text-gray-400 mt-4">Loading Model...</p>
            </div>
        )}
        
        <AnimatePresence>
          {isLoading && (
              <motion.div
                  className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md flex flex-col items-center justify-center z-20 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
              >
                  <Spinner />
                  {loadingMessage && (
                      <p className="text-lg font-serif text-gray-700 dark:text-gray-300 mt-4 text-center px-4">{loadingMessage}</p>
                  )}
              </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Canvas;