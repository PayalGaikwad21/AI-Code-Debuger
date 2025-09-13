import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
    isOpen: boolean;
    onClose: () => void;
    history: HistoryItem[];
    onLoadItem: (item: HistoryItem) => void;
    onClearHistory: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ isOpen, onClose, history, onLoadItem, onClearHistory }) => {
    return (
        <>
            {/* Overlay */}
            <div 
                className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>

            {/* Panel */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-bg-secondary shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-bg-tertiary">
                        <h2 className="text-lg font-semibold text-text-primary">Review History</h2>
                        <button onClick={onClose} className="p-1 rounded-full text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-grow overflow-y-auto">
                        {history.length > 0 ? (
                            <ul>
                                {history.map(item => (
                                    <li key={item.id} className="border-b border-bg-tertiary">
                                        <button 
                                            onClick={() => onLoadItem(item)}
                                            className="w-full text-left p-4 hover:bg-bg-tertiary transition-colors"
                                        >
                                            <p className="font-semibold text-text-primary capitalize">{item.language} Review</p>
                                            <p className="text-xs text-text-secondary mt-1">{item.timestamp}</p>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-text-secondary/50 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5v4m0 0h4" />
                                </svg>
                                <h3 className="font-semibold text-text-primary">No History Yet</h3>
                                <p className="text-sm text-text-secondary mt-1">Run a new code review to see its history here.</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Footer */}
                    {history.length > 0 && (
                         <div className="p-4 border-t border-bg-tertiary">
                             <button
                                 onClick={onClearHistory}
                                 className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-red-400 bg-red-500/10 hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-secondary focus:ring-red-500 transition-colors"
                             >
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                 Clear All History
                             </button>
                         </div>
                    )}
                </div>
            </div>
        </>
    );
};
