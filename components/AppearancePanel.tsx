/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { UserSquareIcon, ImageIcon, SendIcon } from './icons';

interface AppearancePanelProps {
    onModify: (modificationPrompt: string, loadingText: string) => void;
    onBackgroundUpload: (file: File) => void;
    isLoading: boolean;
    canModifyGarment: boolean;
}

interface AppearanceOption {
  value: string;
  label: string;
  loadingText: string;
}

interface AppearanceCategory {
  id: string;
  label: string;
  options: AppearanceOption[];
}

const appearanceCategories: AppearanceCategory[] = [
  {
    id: 'hairstyle',
    label: 'Hairstyle',
    options: [
        { value: 'default', label: 'Select Hairstyle...', loadingText: '' },
        { value: 'Change hairstyle to long and wavy', label: 'Long & Wavy', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a short bob', label: 'Short Bob', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to slicked back', label: 'Slicked Back', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a messy bun', label: 'Messy Bun', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a short fade cut', label: 'Fade Cut', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a buzz cut', label: 'Buzz Cut', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to an afro', label: 'Afro', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a mohawk', label: 'Mohawk', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a crew cut', label: 'Crew Cut', loadingText: 'Changing hairstyle...' },
        { value: 'Change hairstyle to a bowl cut', label: 'Bowl Cut', loadingText: 'Changing hairstyle...' },
    ]
  },
  {
    id: 'beard',
    label: 'Beard',
    options: [
        { value: 'default', label: 'Select Beard...', loadingText: '' },
        { value: 'Add a short stubble beard', label: 'Short Stubble', loadingText: 'Updating facial hair...' },
        { value: 'Add a short, well-groomed full beard', label: 'Full Beard', loadingText: 'Updating facial hair...' },
        { value: 'Add a goatee', label: 'Goatee', loadingText: 'Updating facial hair...' },
        { value: 'Add a van dyke beard', label: 'Van Dyke', loadingText: 'Updating facial hair...' },
        { value: 'Add mutton chops beard', label: 'Mutton Chops', loadingText: 'Updating facial hair...' },
        { value: 'Remove any facial hair', label: 'Remove Beard', loadingText: 'Updating facial hair...' },
    ]
  },
  {
    id: 'glasses',
    label: 'Glasses',
    options: [
        { value: 'default', label: 'Select Glasses...', loadingText: '' },
        { value: 'Add realistic reading glasses', label: 'Reading Glasses', loadingText: 'Updating eyewear...' },
        { value: 'Add realistic aviator sunglasses', label: 'Sunglasses', loadingText: 'Updating eyewear...' },
        { value: 'Add realistic wayfarer glasses', label: 'Wayfarer Glasses', loadingText: 'Updating eyewear...' },
        { value: 'Add realistic round glasses', label: 'Round Glasses', loadingText: 'Updating eyewear...' },
        { value: 'Add realistic cat-eye glasses', label: 'Cat-Eye Glasses', loadingText: 'Updating eyewear...' },
        { value: 'Remove any glasses', label: 'Remove Glasses', loadingText: 'Updating eyewear...' },
    ]
  },
  {
    id: 'jewelry',
    label: 'Jewelry',
    options: [
        { value: 'default', label: 'Select Jewelry...', loadingText: '' },
        { value: 'Add a small silver hoop earring to the left ear', label: 'Hoop Earring', loadingText: 'Adding jewelry...' },
        { value: 'Add small gold stud earrings to both ears', label: 'Stud Earrings', loadingText: 'Adding jewelry...' },
        { value: 'Add a simple, thin silver chain necklace', label: 'Silver Necklace', loadingText: 'Adding jewelry...' },
        { value: 'Add a simple, thin gold chain necklace', label: 'Gold Necklace', loadingText: 'Adding jewelry...' },
        { value: 'Add a simple silver ring on the right index finger', label: 'Silver Ring', loadingText: 'Adding jewelry...' },
        { value: 'Remove any jewelry', label: 'Remove Jewelry', loadingText: 'Removing jewelry...' },
    ]
  },
  {
    id: 'shoes',
    label: 'Shoes',
    options: [
        { value: 'default', label: 'Select Shoes...', loadingText: '' },
        { value: 'Add white sneakers to the feet', label: 'White Sneakers', loadingText: 'Changing shoes...' },
        { value: 'Add brown leather boots to the feet', label: 'Leather Boots', loadingText: 'Changing shoes...' },
        { value: 'Add black high heels to the feet', label: 'High Heels', loadingText: 'Changing shoes...' },
        { value: 'Add simple sandals to the feet', label: 'Sandals', loadingText: 'Changing shoes...' },
        { value: 'Add black dress shoes to the feet', label: 'Dress Shoes', loadingText: 'Changing shoes...' },
        { value: 'Add slip-on loafers to the feet', label: 'Loafers', loadingText: 'Changing shoes...' },
        { value: 'Add athletic running shoes to the feet', label: 'Running Shoes', loadingText: 'Changing shoes...' },
        { value: 'Make the person barefoot', label: 'Remove Shoes', loadingText: 'Removing shoes...' },
    ]
  },
];

const garmentColors = [
    { name: 'Red', hex: '#EF4444' },
    { name: 'Blue', hex: '#3B82F6' },
    { name: 'Green', hex: '#22C55E' },
    { name: 'Yellow', hex: '#EAB308' },
    { name: 'Purple', hex: '#8B5CF6' },
    { name: 'Orange', hex: '#F97316' },
    { name: 'Black', hex: '#1F2937' },
    { name: 'White', hex: '#F9FAFB' },
];

const shoeColors = garmentColors;

const AppearancePanel: React.FC<AppearancePanelProps> = ({ onModify, onBackgroundUpload, isLoading, canModifyGarment }) => {
    const [customPrompt, setCustomPrompt] = useState('');
    
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>, category: AppearanceCategory) => {
        const selectedValue = e.target.value;
        if (selectedValue !== 'default') {
            const selectedOption = category.options.find(opt => opt.value === selectedValue);
            if (selectedOption) {
                onModify(selectedOption.value, selectedOption.loadingText);
            }
        }
        // Reset dropdown to default after selection to allow re-selecting the same option
        e.target.value = 'default';
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type.startsWith('image/')) {
                onBackgroundUpload(file);
            }
        }
    };

    const handleCustomModify = () => {
        if (customPrompt.trim() && !isLoading) {
            onModify(customPrompt, 'Applying your custom edit...');
            setCustomPrompt('');
        }
    };

    return (
        <div className="flex flex-col pt-6 border-t border-gray-400/50 dark:border-gray-600/50">
            <div className="flex items-center gap-2 border-b border-gray-400/50 dark:border-gray-600/50 pb-2 mb-3">
                <UserSquareIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                <h2 className="text-xl font-serif tracking-wider text-gray-800 dark:text-gray-200">Appearance</h2>
            </div>

            <div className="space-y-4">
                {/* Custom Edit Section */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Custom Edit</h3>
                    <div className="relative">
                        <textarea
                            value={customPrompt}
                            onChange={(e) => setCustomPrompt(e.target.value)}
                            placeholder="e.g., 'add a denim jacket' or 'change shirt to blue'"
                            disabled={isLoading}
                            rows={2}
                            className="w-full text-sm bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 py-2 px-3 pr-10 rounded-md transition-all duration-200 ease-in-out focus:ring-2 focus:ring-gray-800 dark:focus:ring-gray-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                        <button
                            onClick={handleCustomModify}
                            disabled={isLoading || !customPrompt.trim()}
                            className="absolute top-1/2 right-2 -translate-y-1/2 p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            aria-label="Apply custom edit"
                        >
                            <SendIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Garment & Shoe Color Section */}
                {canModifyGarment && (
                    <>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Garment Color</h3>
                            <div className="grid grid-cols-8 gap-2">
                                {garmentColors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => onModify(`Change the color of the garment to ${color.name}`, `Changing color to ${color.name.toLowerCase()}...`)}
                                        disabled={isLoading}
                                        className="w-8 h-8 rounded-full border border-gray-300/80 dark:border-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 dark:focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-90"
                                        style={{ backgroundColor: color.hex }}
                                        aria-label={`Change garment color to ${color.name}`}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Shoe Color</h3>
                            <div className="grid grid-cols-8 gap-2">
                                {shoeColors.map(color => (
                                    <button
                                        key={color.name}
                                        onClick={() => onModify(`Change the color of the shoes to ${color.name}`, `Changing shoe color to ${color.name.toLowerCase()}...`)}
                                        disabled={isLoading}
                                        className="w-8 h-8 rounded-full border border-gray-300/80 dark:border-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 dark:focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-90"
                                        style={{ backgroundColor: color.hex }}
                                        aria-label={`Change shoe color to ${color.name}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </>
                )}
                
                {appearanceCategories.map(category => (
                    <div key={category.id}>
                        <label htmlFor={category.id} className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">{category.label}</label>
                        <select
                            id={category.id}
                            onChange={(e) => handleSelectChange(e, category)}
                            disabled={isLoading}
                            value="default"
                            className="w-full text-center bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-2 px-3 rounded-md transition-all duration-200 ease-in-out hover:border-gray-400 dark:hover:border-gray-500 focus:ring-2 focus:ring-gray-800 dark:focus:ring-gray-200 focus:outline-none text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 dark:disabled:bg-gray-800"
                        >
                            {category.options.map(option => (
                                <option key={option.value} value={option.value} disabled={option.value === 'default'}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                ))}
                
                {/* Background Section */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Background</h3>
                    <div className="grid grid-cols-4 gap-2">
                        <button onClick={() => onModify("Change the background to a clean, white studio backdrop", "Changing background...")} disabled={isLoading} className="text-xs text-center bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-2 px-1 rounded-md transition-colors hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-50">
                            Studio
                        </button>
                        <button onClick={() => onModify("Change the background to a blurry, sunlit outdoor cafe scene", "Changing background...")} disabled={isLoading} className="text-xs text-center bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-2 px-1 rounded-md transition-colors hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-50">
                            Outdoor
                        </button>
                        <button onClick={() => onModify("Change the background to a vibrant, neon-lit city street at night", "Changing background...")} disabled={isLoading} className="text-xs text-center bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-2 px-1 rounded-md transition-colors hover:border-gray-400 dark:hover:border-gray-500 disabled:opacity-50">
                            Neon City
                        </button>
                        <label htmlFor="background-upload" className={`cursor-pointer text-xs text-center bg-white dark:bg-gray-800 border border-gray-300/80 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-2 px-1 rounded-md transition-colors flex items-center justify-center gap-1.5 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-400 dark:hover:border-gray-500'}`}>
                           <ImageIcon className="w-3.5 h-3.5" /> Upload
                        </label>
                        <input id="background-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp, image/avif, image/heic, image/heif" onChange={handleFileChange} disabled={isLoading}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppearancePanel;