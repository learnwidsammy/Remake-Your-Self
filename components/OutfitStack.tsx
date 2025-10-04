/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { OutfitLayer } from '../types';
import { Trash2Icon, SparklesIcon, SunIcon, MoonIcon } from './icons';

interface OutfitStackProps {
  outfitHistory: OutfitLayer[];
  onRemoveLastGarment: () => void;
  onGenerateVariations: () => void;
  canGenerateVariations: boolean;
  isLoading: boolean;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const OutfitStack: React.FC<OutfitStackProps> = ({ outfitHistory, onRemoveLastGarment, onGenerateVariations, canGenerateVariations, isLoading, isDarkMode, onToggleDarkMode }) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between border-b border-gray-400/50 dark:border-gray-600/50 pb-2 mb-3">
        <h2 className="text-xl font-serif tracking-wider text-gray-800 dark:text-gray-200">Outfit Stack</h2>
        <div className="flex items-center gap-2">
          {canGenerateVariations && (
            <button 
              onClick={onGenerateVariations}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200 bg-gray-100/80 dark:bg-gray-800/80 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors active:scale-95 disabled:opacity-50"
            >
              <SparklesIcon className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              Remix
            </button>
          )}
          <button 
            onClick={onToggleDarkMode}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <SunIcon className="w-5 h-5 text-yellow-400" /> : <MoonIcon className="w-5 h-5 text-gray-700" />}
          </button>
        </div>
      </div>
      <div className="space-y-2">
        {outfitHistory.map((layer, index) => (
          <div
            key={layer.garment?.id || 'base'}
            className="flex items-center justify-between bg-white/50 dark:bg-gray-900/50 p-2 rounded-lg animate-fade-in border border-gray-200/80 dark:border-gray-800/80"
          >
            <div className="flex items-center overflow-hidden">
                <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 mr-3 text-xs font-bold text-gray-600 dark:text-gray-400 bg-gray-200 dark:bg-gray-800 rounded-full">
                  {index + 1}
                </span>
                {layer.garment && (
                    <img src={layer.garment.url} alt={layer.garment.name} className="flex-shrink-0 w-12 h-12 object-cover rounded-md mr-3" />
                )}
                <span className="font-semibold text-gray-800 dark:text-gray-200 truncate" title={layer.garment?.name}>
                  {layer.garment ? layer.garment.name : 'Base Model'}
                </span>
            </div>
            {index > 0 && index === outfitHistory.length - 1 && (
               <button
                onClick={onRemoveLastGarment}
                className="flex-shrink-0 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors p-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30"
                aria-label={`Remove ${layer.garment?.name}`}
              >
                <Trash2Icon className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
        {outfitHistory.length === 1 && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 pt-4">Your stacked items will appear here. Select an item from the wardrobe below.</p>
        )}
      </div>
    </div>
  );
};

export default OutfitStack;