import React from 'react';
import type { ReviewItem, BestPractice } from '../types';

interface ResultCardProps {
    item: ReviewItem;
    type: 'bug' | 'improvement';
}

export const ResultCard: React.FC<ResultCardProps> = ({ item, type }) => {
    const colorClasses = type === 'bug'
        ? { border: 'border-red-500/50', bg: 'bg-red-500/10', text: 'text-red-400' }
        : { border: 'border-yellow-500/50', bg: 'bg-yellow-500/10', text: 'text-yellow-400' };

    return (
        <div className={`border ${colorClasses.border} ${colorClasses.bg} rounded-lg p-4 transition-all duration-200 ease-in-out hover:scale-[1.01] hover:shadow-lg hover:border-opacity-75`}>
            <div className="flex justify-between items-start">
                <h4 className={`font-semibold ${colorClasses.text}`}>{item.type}</h4>
                <span className="text-xs font-mono bg-bg-tertiary text-text-secondary px-2 py-1 rounded">Line: {item.line}</span>
            </div>
            <p className="text-sm text-text-primary mt-2">{item.description}</p>
            <div className="mt-3 pt-3 border-t border-gray-600/50">
                <p className="text-xs font-semibold text-green-400 mb-1">Suggestion:</p>
                <p className="text-sm text-text-secondary font-mono bg-bg-primary p-2 rounded">{item.suggestion}</p>
            </div>
        </div>
    );
};


interface BestPracticeCardProps {
    item: BestPractice;
}

export const BestPracticeCard: React.FC<BestPracticeCardProps> = ({ item }) => {
    return (
         <div className="border border-blue-500/50 bg-blue-500/10 rounded-lg p-4 transition-all duration-200 ease-in-out hover:scale-[1.01] hover:shadow-lg hover:border-opacity-75">
            <h4 className="font-semibold text-blue-400">{item.topic}</h4>
            <p className="text-sm text-text-primary mt-2">{item.description}</p>
            <div className="mt-3 pt-3 border-t border-gray-600/50">
                <p className="text-xs font-semibold text-green-400 mb-1">Example:</p>
                <pre className="text-sm text-text-secondary font-mono bg-bg-primary p-2 rounded overflow-x-auto">
                    <code>{item.example}</code>
                </pre>
            </div>
        </div>
    );
}