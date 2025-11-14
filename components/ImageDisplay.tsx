
import React from 'react';
import { ImageData } from '../types';
import { SpinnerIcon, ImageIcon } from './Icons';

interface ImageDisplayProps {
  imageData: ImageData | null;
  isLoading: boolean;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageData, isLoading }) => {
  return (
    <div className="w-full aspect-square bg-green-100 rounded-3xl shadow-inner border-2 border-green-200 flex items-center justify-center p-4 relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center z-10 transition-opacity duration-300">
          <SpinnerIcon className="w-16 h-16 text-green-600" />
          <p className="mt-4 text-green-800 font-semibold text-lg">Generating your vision...</p>
        </div>
      )}
      {!imageData ? (
        <div className="text-center text-green-500">
          <ImageIcon className="w-24 h-24 mx-auto" />
          <h3 className="mt-4 text-xl font-semibold text-green-800">Your Dream Garden Awaits</h3>
          <p className="text-green-600 mt-1">Describe your garden to see it come to life.</p>
        </div>
      ) : (
        <img
          src={`data:${imageData.mimeType};base64,${imageData.base64}`}
          alt="Generated Garden"
          className="w-full h-full object-cover rounded-2xl transition-all duration-500 ease-in-out transform hover:scale-105"
        />
      )}
    </div>
  );
};

export default ImageDisplay;
