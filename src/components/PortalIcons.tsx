import React from 'react';
import { SkillCardItem } from '../data/portfolioData';

export function NavOrbIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="navOrb" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#002682" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#navOrb)" stroke="#FFFFFF" strokeWidth="1" />
      <ellipse
        cx="9.5"
        cy="7.5"
        rx="4.5"
        ry="2.2"
        fill="#FFFFFF"
        fillOpacity="0.55"
        transform="rotate(-18 9.5 7.5)"
      />
    </svg>
  );
}

export function UserGlassIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="userGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="100%" stopColor="#0037B0" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="7.5" r="4" fill="url(#userGlass)" stroke="#002682" strokeWidth="1" />
      <path
        d="M4.5 20.5C4.5 16.5 7.8 14 12 14C16.2 14 19.5 16.5 19.5 20.5"
        fill="url(#userGlass)"
        stroke="#002682"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FolderIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 6C3 4.9 3.9 4 5 4H9.5L11.5 6.5H19C20.1 6.5 21 7.4 21 8.5V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V6Z"
        fill="#CCE5FF"
        stroke="#006398"
        strokeWidth="1.25"
      />
      <path
        d="M3 9.5H21V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V9.5Z"
        fill="#60A5FA"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function ClockIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="7" fill="#EFF4FF" />
      <path d="M12 7.5V12L15 14" stroke="#0037B0" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function DiscIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#DCE9FF" stroke="#006398" strokeWidth="1.25" />
      <circle cx="12" cy="12" r="3" fill="#FFFFFF" stroke="#0037B0" strokeWidth="1.25" />
    </svg>
  );
}

export function EnvelopeIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" fill="#CCE5FF" stroke="#006398" strokeWidth="1.25" />
      <path d="M3.5 6.5L12 13L20.5 6.5" stroke="#0037B0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#CCE5FF" stroke="#006398" strokeWidth="1.25" />
      <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="#0037B0" strokeWidth="1.1" />
      <path d="M3.5 12H20.5" stroke="#0037B0" strokeWidth="1.1" />
    </svg>
  );
}

export function MagnifierIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="#CCE5FF" stroke="#0037B0" strokeWidth="1.5" />
      <path d="M15.5 15.5L20.5 20.5" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function DocumentIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" fill="#FFFFFF" stroke="#006398" strokeWidth="1.5" />
      <path d="M8 8H16M8 12H16M8 16H13" stroke="#0037B0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SendMailButtonIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M3 6L12 13L21 6" stroke="#0037B0" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function SkillIcon({ iconKey }: { iconKey: SkillCardItem['iconKey'] }) {
  switch (iconKey) {
    case 'excel':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="excelGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="48%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="excelSheet" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
          </defs>
          <rect x="13" y="5" width="22" height="28" rx="2.5" fill="url(#excelSheet)" stroke="#64748B" strokeWidth="1.2" />
          <rect x="16" y="9" width="7" height="4" rx="0.5" fill="#86EFAC" />
          <rect x="25" y="9" width="7" height="4" rx="0.5" fill="#BBF7D0" />
          <rect x="16" y="15" width="7" height="4" rx="0.5" fill="#BBF7D0" />
          <rect x="25" y="15" width="7" height="4" rx="0.5" fill="#86EFAC" />
          <rect x="16" y="21" width="7" height="4" rx="0.5" fill="#86EFAC" />
          <rect x="25" y="21" width="7" height="4" rx="0.5" fill="#BBF7D0" />
          <rect x="16" y="27" width="7" height="3" rx="0.5" fill="#CBD5E1" />
          <rect x="25" y="27" width="7" height="3" rx="0.5" fill="#CBD5E1" />
          <rect x="4" y="10" width="20" height="22" rx="3" fill="url(#excelGreen)" stroke="#14532D" strokeWidth="1.2" />
          <rect x="5.2" y="11.2" width="17.6" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.28" />
          <path d="M9.5 16L18.5 26M18.5 16L9.5 26" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'apify':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <defs>
            <radialGradient id="apifyGlobe" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="60%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#002682" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="19" r="12" fill="url(#apifyGlobe)" stroke="#002682" strokeWidth="1.2" />
          <ellipse cx="18" cy="19" rx="5.5" ry="12" stroke="#DBEAFE" strokeWidth="1" />
          <path d="M6.5 19H29.5" stroke="#DBEAFE" strokeWidth="1" />
          <ellipse
            cx="14.5"
            cy="13"
            rx="4.5"
            ry="2"
            fill="#FFFFFF"
            fillOpacity="0.45"
            transform="rotate(-20 14.5 13)"
          />
          <circle cx="27" cy="26" r="5.5" fill="#E0F2FE" fillOpacity="0.85" stroke="#334155" strokeWidth="1.5" />
          <path d="M31 30L35.5 34.5" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'sentiment':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="docGlass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DBEAFE" />
            </linearGradient>
          </defs>
          <rect x="8" y="6" width="20" height="26" rx="2.5" fill="url(#docGlass)" stroke="#006398" strokeWidth="1.3" />
          <path d="M12 12H24M12 17H24M12 22H19" stroke="#1D4ED8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="26" cy="25" r="6" fill="#93C5FD" fillOpacity="0.7" stroke="#0037B0" strokeWidth="1.5" />
          <path d="M30.5 29.5L35 34" stroke="#002682" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="winBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect x="5" y="7" width="30" height="25" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.3" />
          <path d="M5 10C5 8.34315 6.34315 7 8 7H32C33.6569 7 35 8.34315 35 10V13H5V10Z" fill="url(#winBar)" />
          <circle cx="9" cy="10" r="1" fill="#FFFFFF" />
          <circle cx="12.5" cy="10" r="1" fill="#DBEAFE" />
          <circle cx="20" cy="22.5" r="5" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
          <circle cx="20" cy="22.5" r="2" fill="#FFFFFF" stroke="#334155" strokeWidth="1.2" />
          <path
            d="M20 15.5V17.5M20 27.5V29.5M13 22.5H15M25 22.5H27M15.2 17.7L16.6 19.1M23.4 25.9L24.8 27.3M24.8 17.7L23.4 19.1M16.6 25.9L15.2 27.3"
            stroke="#334155"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'meta':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="metaBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#0037B0" />
            </linearGradient>
          </defs>
          <rect x="6" y="8" width="28" height="24" rx="4" fill="url(#metaBlue)" stroke="#002682" strokeWidth="1.2" />
          <rect x="7.5" y="9.5" width="25" height="8" rx="2.5" fill="#FFFFFF" fillOpacity="0.25" />
          <rect x="11" y="21" width="4" height="7" rx="1" fill="#FFFFFF" />
          <rect x="18" y="17" width="4" height="11" rx="1" fill="#DBEAFE" />
          <rect x="25" y="14" width="4" height="14" rx="1" fill="#FFFFFF" />
        </svg>
      );
    case 'gtm':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <path
            d="M8 10H22L33 21L21 33L10 22V10Z"
            fill="#CCE5FF"
            stroke="#006398"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="16" r="2.5" fill="#FFFFFF" stroke="#0037B0" strokeWidth="1.3" />
          <path d="M18 24L24 18" stroke="#0037B0" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="8" width="28" height="24" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.3" />
          <rect x="6" y="8" width="28" height="6" rx="2" fill="#1D4ED8" />
          <rect x="10" y="18" width="9" height="10" rx="1.5" fill="#93C5FD" stroke="#0037B0" strokeWidth="1" />
          <rect x="22" y="18" width="8" height="4.5" rx="1" fill="#DBEAFE" stroke="#006398" strokeWidth="1" />
          <rect x="22" y="24" width="8" height="4" rx="1" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
        </svg>
      );
    case 'drawio':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <rect x="14" y="6" width="12" height="8" rx="2" fill="#93C5FD" stroke="#0037B0" strokeWidth="1.2" />
          <rect x="6" y="25" width="11" height="8" rx="2" fill="#CCE5FF" stroke="#006398" strokeWidth="1.2" />
          <rect x="23" y="25" width="11" height="8" rx="2" fill="#CCE5FF" stroke="#006398" strokeWidth="1.2" />
          <path d="M20 14V19.5M20 19.5H11.5V25M20 19.5H28.5V25" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'leadership':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="13" r="5" fill="#60A5FA" stroke="#0037B0" strokeWidth="1.3" />
          <path
            d="M10 31C10 25 14.5 21.5 20 21.5C25.5 21.5 30 25 30 31"
            fill="#93C5FD"
            stroke="#0037B0"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="11" cy="16" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.1" />
          <circle cx="29" cy="16" r="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.1" />
        </svg>
      );
    case 'initiative':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="17" r="8.5" fill="#DBEAFE" stroke="#0037B0" strokeWidth="1.3" />
          <path d="M16.5 26H23.5L22.5 31H17.5L16.5 26Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
          <path d="M20 12V17L23 19" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'adaptability':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="12" fill="#CCE5FF" stroke="#006398" strokeWidth="1.3" />
          <ellipse cx="20" cy="20" rx="5.5" ry="12" stroke="#0037B0" strokeWidth="1.1" />
          <path d="M8.5 20H31.5" stroke="#0037B0" strokeWidth="1.1" />
        </svg>
      );
    case 'detail':
      return (
        <svg className="w-9 h-9" viewBox="0 0 40 40" fill="none">
          <rect x="8" y="7" width="24" height="26" rx="3" fill="#FFFFFF" stroke="#006398" strokeWidth="1.3" />
          <path d="M13 15L16.5 18.5L23.5 11.5" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 23H26M13 27.5H22" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
