"use client";

import React from "react";

interface TechGlyphProps {
  id: string;
  className?: string;
}

export function TechGlyph({ id, className = "w-7 h-7" }: TechGlyphProps) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M23.8 6C16.5 6 17 9.2 17 9.2V13.5H24.2V15H13.5C13.5 15 8 14.4 8 22.8C8 31.2 12.8 30.8 12.8 30.8H15.8V26.6C15.8 26.6 15.6 21.8 20.5 21.8H27.8C27.8 21.8 32 21.9 32 17.8V10.6C32 10.6 32.6 6 23.8 6ZM20 9.4C20.9 9.4 21.6 10.1 21.6 11C21.6 11.9 20.9 12.6 20 12.6C19.1 12.6 18.4 11.9 18.4 11C18.4 10.1 19.1 9.4 20 9.4Z"
            fill="#0799A5"
          />
          <path
            d="M24.2 42C31.5 42 31 38.8 31 38.8V34.5H23.8V33H34.5C34.5 33 40 33.6 40 25.2C40 16.8 35.2 17.2 35.2 17.2H32.2V21.4C32.2 21.4 32.4 26.2 27.5 26.2H20.2C20.2 26.2 16 26.1 16 30.2V37.4C16 37.4 15.4 42 24.2 42ZM28 38.6C27.1 38.6 26.4 37.9 26.4 37C26.4 36.1 27.1 35.4 28 35.4C28.9 35.4 29.6 36.1 29.6 37C29.6 37.9 28.9 38.6 28 38.6Z"
            fill="#70C900"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M26 7C26 7 29.5 10.5 24 15C19.5 18.5 22.5 22 25 24C21 21.5 17 17.5 21 13C24 9.5 26 7 26 7Z"
            fill="#70C900"
          />
          <path
            d="M31 11C31 11 33 13.8 29 17C26 19.5 28 21.5 29.5 23C26.5 21.5 24 18.8 27 15.8C29 13.8 31 11 31 11Z"
            fill="#18C8D4"
          />
          <path
            d="M14 28C14 28 22 30.5 31 28.2C34 27.5 36.5 28.8 35.5 31C34.5 33.2 29.5 34.2 29.5 34.2"
            stroke="#18C8D4"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M12 35C18 37.5 30 37.5 36 35"
            stroke="#70C900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M15 40.5C21 42 28 42 33 40.5"
            stroke="#0799A5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="8" fill="#70C900" />
          <path
            d="M22 20V32.5C22 35.5 20 37 17.2 37C15.2 37 13.8 36 13 34.5L15.6 32.8C16.1 33.6 16.6 34.1 17.4 34.1C18.3 34.1 18.8 33.6 18.8 32.3V20H22Z"
            fill="#071222"
          />
          <path
            d="M25.5 33.8L28.2 32.1C28.9 33.3 29.9 34.1 31.5 34.1C32.9 34.1 33.7 33.4 33.7 32.4C33.7 31.3 32.8 30.8 31 30L30 29.5C27.2 28.3 25.6 26.8 25.6 23.9C25.6 21.2 27.6 19.3 30.8 19.3C33.1 19.3 34.8 20.2 36 22.2L33.4 23.9C32.8 22.8 32 22.3 30.8 22.3C29.6 22.3 28.9 23 28.9 23.9C28.9 24.9 29.6 25.4 31.4 26.2L32.4 26.7C35.6 28.1 37.2 29.6 37.2 32.4C37.2 35.6 34.7 37.2 31.4 37.2C28.2 37.2 26.3 35.7 25.5 33.8Z"
            fill="#071222"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#70C900" />
          <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#18C8D4" strokeWidth="2.4" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            stroke="#18C8D4"
            strokeWidth="2.4"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7"
            stroke="#0799A5"
            strokeWidth="2.4"
            transform="rotate(120 24 24)"
          />
        </svg>
      );
    case "flutter":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M26 6L10 22L15 27L36 6H26Z" fill="#18C8D4" />
          <path d="M26 22L17.5 30.5L22.5 35.5L36 22H26Z" fill="#0799A5" />
          <path d="M22.5 35.5L26 39H36L27.5 30.5L22.5 35.5Z" fill="#70C900" />
        </svg>
      );
    default:
      return (
        <div
          className={`flex items-center justify-center rounded-lg bg-[#0799A5]/20 text-[#18C8D4] font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold ${className}`}
        >
          {id.slice(0, 2).toUpperCase()}
        </div>
      );
  }
}
