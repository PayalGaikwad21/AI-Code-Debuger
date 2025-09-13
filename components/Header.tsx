import React from 'react';

interface HeaderProps {
    onToggleHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleHistory }) => {
    return (
        <header className="bg-bg-secondary shadow-md p-4">
            <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
                 <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
                        <path d="M18 9h2a2 2 0 0 1 2 2v10l-4-4h-6a2 2 0 0 1-2-2v-2" />
                        <polyline points="16 17 12 13 16 9" />
                    </svg>
                    <h1 className="text-xl md:text-2xl font-bold text-text-primary tracking-wide">
                        AI Code Reviewer <span className="text-brand-primary">&</span> Auto-Corrector
                    </h1>
                 </div>
                 <button 
                    onClick={onToggleHistory}
                    className="flex items-center gap-2 px-3 py-1.5 border border-bg-tertiary text-sm font-medium rounded-md text-text-secondary hover:bg-bg-tertiary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-secondary focus:ring-brand-primary transition-colors"
                    aria-label="View review history"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    History
                 </button>
            </div>
        </header>
    );
};