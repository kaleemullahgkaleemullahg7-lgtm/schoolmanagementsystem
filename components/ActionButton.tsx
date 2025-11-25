
import React from 'react';
import Spinner from './Spinner';

interface ActionButtonProps {
  onClick: () => void;
  isDisabled: boolean;
  isLoading: boolean;
  text: string;
  loadingText: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ onClick, isDisabled, isLoading, text, loadingText }) => {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className="w-full flex items-center justify-center py-3 px-4 text-base font-medium text-center text-white rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-300 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <>
          <Spinner className="w-5 h-5 mr-3" />
          {loadingText}
        </>
      ) : (
        text
      )}
    </button>
  );
};

export default ActionButton;
