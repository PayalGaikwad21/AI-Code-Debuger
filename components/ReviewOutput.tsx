import React, { useState, useCallback } from 'react';
import type { ReviewResult } from '../types';
import { OutputTab } from '../types';
import { Spinner } from './Spinner';
import { ResultCard, BestPracticeCard } from './ResultCard';
import { TabButton } from './TabButton';
import { IconButton } from './IconButton';

interface ReviewOutputProps {
    result: ReviewResult | null;
    isLoading: boolean;
    error: string | null;
}

const CorrectedCodeBlock: React.FC<{ code: string }> = ({ code }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(() => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [code]);

    const handleDownload = useCallback(() => {
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'corrected_code.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [code]);


    return (
        <div className="mt-4">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Corrected Code</h3>
            <div className="relative bg-bg-primary rounded-lg">
                <pre className="p-4 text-sm text-text-secondary font-mono overflow-x-auto max-h-60">
                    <code>{code}</code>
                </pre>
                <div className="absolute top-2 right-2 flex gap-2">
                     <IconButton onClick={handleCopy} label={copied ? 'Copied!' : 'Copy'} icon="copy"/>
                     <IconButton onClick={handleDownload} label="Download" icon="download"/>
                </div>
            </div>
        </div>
    );
};


export const ReviewOutput: React.FC<ReviewOutputProps> = ({ result, isLoading, error }) => {
    const [activeTab, setActiveTab] = useState<OutputTab>(OutputTab.Bugs);

    const renderContent = () => {
        if (!result) return null;

        switch (activeTab) {
            case OutputTab.Bugs:
                return result.bugs.length > 0 
                    ? result.bugs.map((item, index) => <ResultCard key={index} item={item} type="bug" />)
                    : <p className="text-text-secondary text-center p-4">No bugs found. Great job!</p>;
            case OutputTab.Improvements:
                return result.improvements.length > 0 
                    ? result.improvements.map((item, index) => <ResultCard key={index} item={item} type="improvement" />)
                    : <p className="text-text-secondary text-center p-4">No specific improvements suggested.</p>;
            case OutputTab.BestPractices:
                return result.bestPractices.length > 0
                    ? result.bestPractices.map((item, index) => <BestPracticeCard key={index} item={item} />)
                    : <p className="text-text-secondary text-center p-4">No best practice tips generated.</p>;
            default:
                return null;
        }
    };
    
    if (isLoading) {
        return (
            <div className="bg-bg-secondary rounded-lg shadow-xl flex items-center justify-center h-[calc(100vh-150px)] max-h-[800px]">
                <div className="text-center">
                    <Spinner size="large" />
                    <p className="mt-4 text-lg text-text-secondary animate-pulse">AI is reviewing your code...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-bg-secondary rounded-lg shadow-xl flex flex-col items-center justify-center h-[calc(100vh-150px)] max-h-[800px] p-6 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500 mb-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <h3 className="text-xl font-semibold text-red-400">An Error Occurred</h3>
                <p className="text-text-secondary mt-2">{error}</p>
            </div>
        );
    }
    
    if (!result) {
        return (
             <div className="bg-bg-secondary rounded-lg shadow-xl flex flex-col items-center justify-center h-[calc(100vh-150px)] max-h-[800px] p-6 text-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-text-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                 </svg>
                <h3 className="text-xl font-semibold text-text-primary">Ready for Review</h3>
                <p className="text-text-secondary mt-2">Enter your code and click "Run AI Review" to see the magic happen.</p>
            </div>
        );
    }

    return (
        <div className="bg-bg-secondary rounded-lg shadow-xl flex flex-col h-[calc(100vh-150px)] max-h-[800px]">
            <div className="p-3 border-b border-bg-tertiary">
                <div className="flex space-x-1 border-b border-bg-tertiary mb-2">
                    {Object.values(OutputTab).map(tab => (
                        <TabButton key={tab} label={tab} isActive={activeTab === tab} onClick={() => setActiveTab(tab)} />
                    ))}
                </div>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
                <div key={activeTab} className="animate-fadeIn space-y-4">
                    {renderContent()}
                </div>
            </div>
            <div className="p-4 border-t border-bg-tertiary bg-bg-secondary/50 backdrop-blur-sm rounded-b-lg">
                <CorrectedCodeBlock code={result.correctedCode} />
            </div>
        </div>
    );
};