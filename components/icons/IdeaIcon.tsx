
import React from 'react';

export const IdeaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M15.05 5A5 5 0 0 1 19 8.95a5 5 0 0 1-4 4.95V17a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3.1A5 5 0 0 1 5 8.95a5 5 0 0 1 4-4.95V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1.05z"/>
        <path d="M12 21h.01"/>
        <path d="M9 17v1a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-1"/>
    </svg>
);
