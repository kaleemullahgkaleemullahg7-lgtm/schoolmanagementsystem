
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-base-200 shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-8 h-8 text-brand-primary"
          >
            <path
              fillRule="evenodd"
              d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-7.19c-2.66 1.684-4.708 3.982-6.024 6.618a.75.75 0 01-1.286-.777 9.75 9.75 0 012.08-5.017.75.75 0 01.96-.323 8.25 8.25 0 006.845-3.415.75.75 0 01.221-.676 7.503 7.503 0 00-6.42-3.884z"
              clipRule="evenodd"
            />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">
            Gemini Image Editor
          </h1>
        </div>
         <a 
          href="https://ai.google.dev/gemini-api/docs/models/gemini" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-sm text-text-secondary hover:text-brand-primary transition-colors"
        >
          Powered by Gemini
        </a>
      </div>
    </header>
  );
};

export default Header;
