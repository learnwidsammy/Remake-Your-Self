/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { POSE_ICONS } from './PoseIcons';
import { motion } from 'framer-motion';

interface PoseCarouselProps {
  onSelectPose: (index: number) => void;
  poseInstructions: string[];
  currentPoseIndex: number;
  availablePoseKeys: string[];
  isLoading: boolean;
}

const PoseCarousel: React.FC<PoseCarouselProps> = ({ onSelectPose, poseInstructions, currentPoseIndex, availablePoseKeys, isLoading }) => {
  return (
    <motion.div 
        className="absolute bottom-6 left-0 right-0 z-30 flex justify-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="w-full max-w-sm md:max-w-md bg-white/60 dark:bg-gray-950/60 backdrop-blur-md rounded-xl p-2 border border-gray-300/50 dark:border-gray-700/50">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 snap-x snap-mandatory no-scrollbar">
          {poseInstructions.map((pose, index) => {
            const Icon = POSE_ICONS[pose];
            const isAvailable = availablePoseKeys.includes(pose);
            const isSelected = index === currentPoseIndex;
            
            return (
              <button 
                key={pose} 
                onClick={() => onSelectPose(index)} 
                disabled={isLoading}
                className={`flex-shrink-0 snap-center flex flex-col items-center justify-center w-20 h-20 p-2 rounded-lg transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 dark:focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed
                  ${isSelected 
                    ? 'bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 shadow-lg' 
                    : isAvailable
                    ? 'bg-gray-200/80 dark:bg-gray-700/80 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-300/60 dark:border-gray-700/60'
                  }
                `}
                aria-label={`Select pose: ${pose}`}
              >
                {Icon ? 
                  <Icon className={`w-10 h-10 ${isSelected ? 'text-white dark:text-gray-900' : 'text-gray-700 dark:text-gray-300'}`} /> 
                  : <div className="w-10 h-10 bg-gray-300 rounded-md" />
                }
                <span className="text-xs mt-1 block truncate w-full text-center">{pose.split(',')[0]}</span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default PoseCarousel;