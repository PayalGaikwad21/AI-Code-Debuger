import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { ReviewOutput } from './components/ReviewOutput';
import { HistoryPanel } from './components/HistoryPanel';
import { runCodeReview } from './services/geminiService';
import type { ReviewResult, HistoryItem } from './types';
import { INITIAL_CODE, SUPPORTED_LANGUAGES } from './constants';

const App: React.FC = () => {
    const [code, setCode] = useState<string>(INITIAL_CODE);
    const [language, setLanguage] = useState<string>(SUPPORTED_LANGUAGES[0].value);
    const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem('codeReviewHistory');
            if (storedHistory) {
                setHistory(JSON.parse(storedHistory));
            }
        } catch (err) {
            console.error("Failed to load history from localStorage", err);
            localStorage.removeItem('codeReviewHistory'); // Clear corrupted data
        }
    }, []);

    const handleRunReview = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setReviewResult(null);

        if (!process.env.API_KEY) {
            setError("API_KEY environment variable not set. Please configure it to use the AI features.");
            setIsLoading(false);
            return;
        }

        try {
            const result = await runCodeReview(code, language);
            setReviewResult(result);
            
            const newHistoryItem: HistoryItem = {
                id: Date.now().toString(),
                timestamp: new Date().toLocaleString(),
                language,
                code,
                result,
            };

            setHistory(prevHistory => {
                const updatedHistory = [newHistoryItem, ...prevHistory].slice(0, 50); // Keep last 50 reviews
                localStorage.setItem('codeReviewHistory', JSON.stringify(updatedHistory));
                return updatedHistory;
            });

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "An unknown error occurred during the review.");
        } finally {
            setIsLoading(false);
        }
    }, [code, language]);

    const handleLoadHistory = (item: HistoryItem) => {
        setCode(item.code);
        setLanguage(item.language);
        setReviewResult(item.result);
        setIsHistoryOpen(false);
    };

    const handleClearHistory = () => {
        setHistory([]);
        localStorage.removeItem('codeReviewHistory');
    };


    return (
        <div className="min-h-screen bg-bg-primary font-sans">
            <Header onToggleHistory={() => setIsHistoryOpen(true)} />
            <main className="p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-screen-2xl mx-auto">
                <CodeInput
                    code={code}
                    setCode={setCode}
                    language={language}
                    setLanguage={setLanguage}
                    onRunReview={handleRunReview}
                    isLoading={isLoading}
                />
                <ReviewOutput
                    result={reviewResult}
                    isLoading={isLoading}
                    error={error}
                />
            </main>
            <HistoryPanel 
                isOpen={isHistoryOpen}
                onClose={() => setIsHistoryOpen(false)}
                history={history}
                onLoadItem={handleLoadHistory}
                onClearHistory={handleClearHistory}
            />
        </div>
    );
};

export default App;