
import React from 'react';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  isDisabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, onPromptChange, isDisabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="prompt-input" className="block mb-2 text-sm font-medium text-text-secondary">
        Describe the edit you want to make:
      </label>
      <textarea
        id="prompt-input"
        rows={4}
        className="block p-2.5 w-full text-sm text-text-primary bg-base-100 rounded-lg border border-base-300 focus:ring-brand-primary focus:border-brand-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        placeholder={isDisabled ? "Upload an image first" : "e.g., 'make the sky a vibrant sunset' or 'add a small, fluffy cat on the bench'"}
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        disabled={isDisabled}
      ></textarea>
    </div>
  );
};

export default PromptInput;
