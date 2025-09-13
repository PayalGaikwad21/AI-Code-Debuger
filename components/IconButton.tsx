
import React from 'react';

interface IconButtonProps {
    onClick: () => void;
    label: string;
    icon: 'copy' | 'download';
}

const icons = {
    copy: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
    ),
    download: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
    )
};


export const IconButton: React.FC<IconButtonProps> = ({ onClick, label, icon }) => {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-1.5 text-xs text-text-secondary bg-bg-tertiary hover:bg-gray-600 px-2 py-1 rounded-md transition-colors"
            title={label}
        >
            {icons[icon]}
            <span>{label}</span>
        </button>
    );
};
