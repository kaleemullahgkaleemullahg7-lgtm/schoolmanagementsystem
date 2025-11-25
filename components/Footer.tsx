
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-base-200 mt-8 py-4">
      <div className="container mx-auto px-4 md:px-8 text-center text-sm text-text-secondary">
        <p>&copy; {new Date().getFullYear()} Gemini Image Editor. All rights reserved.</p>
        <p className="mt-1">
          Built with React, TypeScript, and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
