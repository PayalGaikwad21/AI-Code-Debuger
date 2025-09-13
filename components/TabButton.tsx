
import React from 'react';

interface TabButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
    const activeClasses = 'border-brand-primary text-brand-primary';
    const inactiveClasses = 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-500';

    return (
        <button
            onClick={onClick}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {label}
        </button>
    );
};
