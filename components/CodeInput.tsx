
import React from 'react';
import { SUPPORTED_LANGUAGES } from '../constants';
import { Spinner } from './Spinner';
import { IconButton } from './IconButton';

interface CodeInputProps {
    code: string;
    setCode: (code: string) => void;
    language: string;
    setLanguage: (language: string) => void;
    onRunReview: () => void;
    isLoading: boolean;
}

export const CodeInput: React.FC<CodeInputProps> = ({ code, setCode, language, setLanguage, onRunReview, isLoading }) => {
    return (
        <div className="bg-bg-secondary rounded-lg shadow-xl flex flex-col h-[calc(100vh-150px)] max-h-[800px]">
            <div className="flex items-center justify-between p-3 border-b border-bg-tertiary">
                <div className="flex items-center">
                    <label htmlFor="language-select" className="text-sm font-medium text-text-secondary mr-2">Language:</label>
                    <select
                        id="language-select"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-bg-tertiary border border-gray-600 text-text-primary text-sm rounded-md focus:ring-brand-primary focus:border-brand-primary block w-full p-1.5"
                    >
                        {SUPPORTED_LANGUAGES.map(lang => (
                            <option key={lang.value} value={lang.value}>{lang.label}</option>
                        ))}
                    </select>
                </div>
                 <button
                    onClick={onRunReview}
                    disabled={isLoading}
                    className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
                >
                    {isLoading ? <Spinner /> : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                            </svg>
                            Run AI Review
                        </>
                    )}
                </button>
            </div>
            <div className="relative flex-grow">
                 <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Paste your code here..."
                    className="w-full h-full p-4 bg-bg-primary text-text-secondary font-mono text-sm resize-none border-0 focus:outline-none focus:ring-0 rounded-b-lg"
                    spellCheck="false"
                />
            </div>
        </div>
    );
};
