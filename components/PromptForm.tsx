
import React from 'react';
import { SpinnerIcon, MagicWandIcon } from './Icons';

interface PromptFormProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  placeholder: string;
  buttonText: string;
  label: string;
}

const PromptForm: React.FC<PromptFormProps> = ({ prompt, setPrompt, onSubmit, isLoading, placeholder, buttonText, label }) => {
  return (
    <form onSubmit={onSubmit} className="w-full">
      <label htmlFor="prompt-textarea" className="block text-lg font-semibold text-green-800 mb-2">{label}</label>
      <div className="relative">
        <textarea
          id="prompt-textarea"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full p-4 pr-12 border-2 border-green-200 rounded-2xl focus:ring-2 focus:ring-green-400 focus:border-green-400 transition-shadow duration-300 shadow-sm resize-none bg-white"
          disabled={isLoading}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="mt-4 w-full flex items-center justify-center gap-3 bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transform hover:-translate-y-1"
      >
        {isLoading ? (
          <>
            <SpinnerIcon />
            <span>Working...</span>
          </>
        ) : (
          <>
            <MagicWandIcon />
            <span>{buttonText}</span>
          </>
        )}
      </button>
    </form>
  );
};

export default PromptForm;
