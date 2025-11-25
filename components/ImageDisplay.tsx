
import React from 'react';
import { AppStatus } from '../types';
import Spinner from './Spinner';

interface ImageDisplayProps {
  originalImage?: string;
  editedImage?: string | null;
  status: AppStatus;
  onDownload: () => void;
}

const ImageCard: React.FC<{ title: string; imageUrl?: string; children?: React.ReactNode, cta?: React.ReactNode }> = ({ title, imageUrl, children, cta }) => (
  <div className="w-full flex flex-col">
    <div className="flex justify-between items-center mb-2">
      <h3 className="text-lg font-semibold text-text-secondary">{title}</h3>
      {cta}
    </div>
    <div className="aspect-square w-full bg-base-200 rounded-xl flex items-center justify-center overflow-hidden border-2 border-base-300">
      {imageUrl ? <img src={imageUrl} alt={title} className="w-full h-full object-contain" /> : children}
    </div>
  </div>
);

const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, editedImage, status, onDownload }) => {
  const renderPlaceholder = (text: string) => (
    <div className="flex flex-col items-center justify-center text-text-secondary p-4 text-center">
       <svg className="w-12 h-12 mb-4 text-base-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
      </svg>
      <p>{text}</p>
    </div>
  );

  const downloadButton = (
    <button
      onClick={onDownload}
      className="flex items-center space-x-2 px-3 py-1.5 text-sm font-medium text-text-secondary bg-base-300 rounded-md hover:bg-brand-primary hover:text-white transition-colors"
      aria-label="Download edited image"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
        <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
      </svg>
      <span>Download</span>
    </button>
  );
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <ImageCard title="Original">
        {originalImage ? (
          <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
        ) : renderPlaceholder("Upload an image to start.")}
      </ImageCard>

      <ImageCard 
        title="Edited"
        cta={status !== AppStatus.LOADING && editedImage ? downloadButton : undefined}
      >
        {status === AppStatus.LOADING && (
          <div className="flex flex-col items-center justify-center text-text-secondary">
            <Spinner className="w-12 h-12" />
            <p className="mt-4">AI is working its magic...</p>
          </div>
        )}
        {status !== AppStatus.LOADING && editedImage && (
          <img src={editedImage} alt="Edited" className="w-full h-full object-contain" />
        )}
        {status !== AppStatus.LOADING && !editedImage && (
          renderPlaceholder("Your edited image will appear here.")
        )}
      </ImageCard>
    </div>
  );
};

export default ImageDisplay;
