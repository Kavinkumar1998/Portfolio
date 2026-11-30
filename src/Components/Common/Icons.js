import React from 'react';

// Common SVG Tech and UI Icons
export const Icon = ({ name, size = 20, color = 'currentColor', className = '' }) => {
  const s = size;

  switch (name?.toLowerCase()) {
    // UI Icons
    case 'github':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'externallink':
    case 'external':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    case 'arrowright':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'check':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'send':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case 'mail':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case 'mappin':
    case 'location':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'document':
    case 'file':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'graduationcap':
    case 'education':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
        </svg>
      );
    case 'globe':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case 'server':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'database':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );
    case 'cpu':
    case 'ai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="14" x2="23" y2="14" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="14" x2="4" y2="14" />
        </svg>
      );
    case 'sparkles':
    case 'agent':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          <path d="M5 3v4" />
          <path d="M19 17v4" />
          <path d="M3 5h4" />
          <path d="M17 19h4" />
        </svg>
      );
    case 'code':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'layers':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );

    // Tech Icons
    case 'react':
      return (
        <svg width={s} height={s} viewBox="-11.5 -10.23174 23 20.46348" fill="none" className={className}>
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'redux':
    case 'reduxtoolkit':
    case 'redux toolkit':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#764ABC" className={className}>
          <path d="M15.46 8.01a4.98 4.98 0 0 0-4.04-1.92c-1.39 0-2.67.57-3.58 1.48L6.42 6.15A7.48 7.48 0 0 1 11.42 4c2.14 0 4.1.9 5.51 2.36l-1.47 1.65zm3.43 3.82c0-1.04-.21-2.03-.59-2.93l1.83-1.15c.67 1.25 1.05 2.67 1.05 4.08 0 1.83-.63 3.53-1.68 4.88l-1.66-1.46c.66-.9 1.05-2.06 1.05-3.42zm-5.47 6.16c-1.39 0-2.67-.57-3.58-1.48l1.42-1.42c.57.57 1.35.92 2.16.92 1.45 0 2.67-.99 3.01-2.33l1.96.48a4.99 4.99 0 0 1-4.97 3.83z" />
          <circle cx="12" cy="12" r="1.8" />
        </svg>
      );
    case 'html5':
    case 'html':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#E34F26" className={className}>
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.59-2.437L1.5 0zm16.73 6.13H5.73l.28 3.12h11.91l-.64 7.21-5.31 1.48-5.31-1.48-.36-4.04h2.95l.18 2.07 2.54.68 2.54-.68.32-3.62H5.78L4.8 2.92h14.4l-.97 3.21z" />
        </svg>
      );
    case 'css3':
    case 'css':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#1572B6" className={className}>
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.59-2.437L1.5 0zm16.73 6.13H5.73l.28 3.12h11.91l-.64 7.21-5.31 1.48-5.31-1.48-.36-4.04h2.95l.18 2.07 2.54.68 2.54-.68.32-3.62H5.78L4.8 2.92h14.4l-.97 3.21z" />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#7952B3" className={className}>
          <path d="M21.9 4.2C21.4 2.8 20.3 1.7 18.9 1.2 16.9.5 12 .5 12 .5s-4.9 0-6.9.7C3.7 1.7 2.6 2.8 2.1 4.2 1.4 6.2 1.4 12 1.4 12s0 5.8.7 7.8c.5 1.4 1.6 2.5 3 3 2 .7 6.9.7 6.9.7s4.9 0 6.9-.7c1.4-.5 2.5-1.6 3-3 .7-2 .7-7.8.7-7.8s0-5.8-.7-7.8zM9.5 16.5v-9h3.6c1.6 0 2.6.9 2.6 2.2 0 .9-.5 1.6-1.3 1.9 1 .3 1.7 1.1 1.7 2.2 0 1.5-1.2 2.7-2.9 2.7H9.5zm1.8-7.5v2.2h1.6c.6 0 1.1-.4 1.1-1.1s-.5-1.1-1.1-1.1h-1.6zm0 3.7v2.3h1.8c.7 0 1.2-.5 1.2-1.2 0-.6-.5-1.1-1.2-1.1h-1.8z" />
        </svg>
      );
    case 'material ui':
    case 'materialui':
    case 'mui':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#007FFF" className={className}>
          <path d="M0 2.475v10.39l3 1.733V7.67l6 3.465 6-3.465v6.928l3-1.733V2.475L12 0 0 2.475zM12 13.8l-6 3.465v4.26L12 24l6-2.475v-4.26l-6-3.465z" />
        </svg>
      );
    case 'node.js':
    case 'node':
    case 'nodejs':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#5FA04E" className={className}>
          <path d="M12 0L2 5.774v12.452L12 24l10-5.774V5.774L12 0zm0 2.158l8.13 4.693v9.387L12 20.932 3.87 16.238V6.851L12 2.158z" />
          <path d="M12 5.5l5 2.887v5.774L12 17.048l-5-2.887V8.387L12 5.5z" />
        </svg>
      );
    case 'express':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill={color === 'currentColor' ? '#EEF0F5' : color} className={className}>
          <path d="M3.5 12h17M3.5 6h17M3.5 18h11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'c#':
    case 'csharp':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#239120" className={className}>
          <path d="M11.5 2.5a9.5 9.5 0 1 0 6.7 16.2l-2.1-2.1a6.5 6.5 0 1 1 0-9.2l2.1-2.1A9.45 9.45 0 0 0 11.5 2.5zm8.5 4h1v3h3v1h-3v3h-1v-3h-3v-1h3v-3zm-4 0h1v3h3v1h-3v3h-1v-3h-3v-1h3v-3z" />
        </svg>
      );
    case 'asp.net':
    case 'dotnet':
    case '.net':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#512BD4" className={className}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-4 13.5H6.2V8.5H8a2.5 2.5 0 0 1 0 5h-.02zm6.3 0h-1.6l-2.5-4.2V15.5H8.7V8.5h1.6l2.5 4.1V8.5h1.5zm4.7-5.5h-3.2v1.6h2.8v1.4h-2.8v1.5h3.2v1.5H13.4V8.5H19z" />
        </svg>
      );
    case 'flask':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M10 2v4.5L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 6.5V2" />
          <line x1="8.5" y1="2" x2="15.5" y2="2" />
          <line x1="7" y1="14" x2="17" y2="14" />
        </svg>
      );
    case 'rest api design':
    case 'rest api':
    case 'api':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="M6 10l3 2-3 2" />
          <line x1="11" y1="14" x2="15" y2="14" />
          <circle cx="18" cy="8" r="1" fill="#38BDF8" />
        </svg>
      );
    case 'python':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M11.9 2c-5.1 0-4.8 2.2-4.8 2.2l.01 2.3h4.9v.7H5.2S2 6.8 2 12c0 5.1 2.8 5 2.8 5h1.7v-2.4s-.1-2.8 2.8-2.8h4.8s2.7.1 2.7-2.6V4.6S17 2 11.9 2zm-2.7 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" fill="#3776AB" />
          <path d="M12.1 22c5.1 0 4.8-2.2 4.8-2.2l-.01-2.3h-4.9v-.7h6.8s3.2.4 3.2-4.8c0-5.1-2.8-5-2.8-5h-1.7v2.4s.1 2.8-2.8 2.8H9.9s-2.7-.1-2.7 2.6v4.6S7 22 12.1 22zm2.7-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" fill="#FFD43B" />
        </svg>
      );
    case 'pandas':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#150458" className={className}>
          <rect x="3" y="3" width="4" height="18" rx="1" fill="#FFD43B" />
          <rect x="10" y="7" width="4" height="14" rx="1" fill="#150458" />
          <rect x="17" y="3" width="4" height="12" rx="1" fill="#E70488" />
        </svg>
      );
    case 'scikit-learn':
    case 'scikit learn':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#F7931E" className={className}>
          <circle cx="7" cy="12" r="5" fill="#3499CD" opacity="0.85" />
          <circle cx="15" cy="12" r="6" fill="#F7931E" opacity="0.85" />
        </svg>
      );
    case 'tensorflow':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#FF6F00" className={className}>
          <path d="M12 2.5l8.5 4.9v9.8L12 22.1l-8.5-4.9V7.4L12 2.5zm0 2.3L5.3 8.7v6.6L12 19.2l6.7-3.9V8.7L12 4.8z" />
          <path d="M12 7.5v9m-4-6.5h8" stroke="#FF6F00" strokeWidth="2" />
        </svg>
      );
    case 'keras':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#D00000" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" />
          <path d="M7 6h2.5v12H7zm4 6.5l4.5-6.5h3L13.8 12.3 19 18h-3.2l-3.3-4.5v4.5H11z" fill="#FFF" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#EE4C2C" className={className}>
          <path d="M12 2a9 9 0 0 0-6.4 15.3l1.8-1.8A6.5 6.5 0 0 1 12 4.5a6.5 6.5 0 0 1 4.6 11l1.8 1.8A9 9 0 0 0 12 2zm1 4.5v4h2v2h-2v4h-2v-4H9v-2h2v-4z" />
          <circle cx="17.5" cy="6.5" r="1.5" />
        </svg>
      );
    case 'yolo':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#00FFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="2" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'cv':
    case 'computer vision':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'nlp':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <line x1="8" y1="9" x2="16" y2="9" />
          <line x1="8" y1="13" x2="13" y2="13" />
        </svg>
      );
    case 'large language models (llms)':
    case 'llms':
    case 'llm':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.5V11a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2V9.5C8.8 8.8 8 7.5 8 6a4 4 0 0 1 4-4z" />
          <path d="M7 17v-1a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1" />
          <circle cx="12" cy="19" r="2" />
        </svg>
      );
    case 'retrieval-augmented generation (rag)':
    case 'rag':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <path d="M8 11h6" />
          <path d="M11 8v6" />
        </svg>
      );
    case 'langchain':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <line x1="8.5" y1="7.5" x2="15.5" y2="7.5" />
          <line x1="7.5" y1="8.5" x2="10.5" y2="15.5" />
          <line x1="16.5" y1="8.5" x2="13.5" y2="15.5" />
        </svg>
      );
    case 'crewai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'multi-agent systems':
    case 'multi-agent':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="5" cy="6" r="3" />
          <circle cx="19" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M7.5 7.5L16.5 7.5" strokeDasharray="2 2" />
          <path d="M6.5 9L10.5 16" strokeDasharray="2 2" />
          <path d="M17.5 9L13.5 16" strokeDasharray="2 2" />
        </svg>
      );
    case 'llm apis':
    case 'llm api':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 8h10M7 12h6M7 16h8" />
        </svg>
      );
    case 'generative ai':
    case 'gen ai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 2l2.4 6.8L21 12l-6.6 3.2L12 22l-2.4-6.8L3 12l6.6-3.2L12 2z" />
        </svg>
      );
    case 'agentic ai':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
          <circle cx="12" cy="12" r="2" fill="#8B5CF6" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#47A248" className={className}>
          <path d="M12.001 0c-.39 0-.74.15-.99.39L10.8 1.9c-.38 2.2-1.37 4.26-2.82 5.95-2.2 2.58-3.48 5.86-3.48 9.27 0 4.18 3.32 7.57 7.42 7.86.08.01.16.02.24.02.39 0 .74-.15.99-.39l.21-1.51c.38-2.2 1.37-4.26 2.82-5.95 2.2-2.58 3.48-5.86 3.48-9.27 0-4.18-3.32-7.57-7.42-7.86-.08-.01-.16-.02-.24-.02zm-.09 21.8c-2.87-.23-5.18-2.58-5.18-5.49 0-2.44.89-4.81 2.52-6.73 1.15-1.35 1.99-2.95 2.45-4.68l.21-.8v17.7z" />
        </svg>
      );
    case 'postgresql':
    case 'postgres':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#336791" className={className}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5h-2v-5h2v5zm0-7h-2V7h2v2.5z" />
        </svg>
      );
    case 'firestore':
    case 'firebase':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#FFA611" className={className}>
          <path d="M4.3 18.5L2 6.8c-.1-.7.7-1.1 1.2-.6l4.2 4.2 3.8-7.5c.3-.6 1.2-.6 1.5 0l2.4 4.7 3.3-6.5c.4-.7 1.4-.6 1.6.2l3.4 17.2c.2.9-.6 1.7-1.5 1.7H5.8c-.9 0-1.7-.8-1.5-1.7z" />
        </svg>
      );
    case 'sql':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      );

    default:
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
  }
};

export default Icon;
