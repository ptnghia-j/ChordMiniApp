'use client';

import React from 'react';
import { HiExclamationTriangle } from 'react-icons/hi2';

const BackendUnavailableBanner: React.FC = () => {
  return (
    <div
      id="backend-unavailable-banner"
      role="status"
      aria-live="polite"
      className="w-full rounded-2xl border border-amber-300/90 bg-amber-50/95 px-3.5 py-2.5 text-amber-950 shadow-[0_10px_30px_-18px_rgba(180,83,9,0.35)] backdrop-blur-md transition-colors duration-300 dark:border-amber-500/40 dark:bg-amber-950/75 dark:text-amber-100 dark:shadow-[0_14px_36px_-20px_rgba(0,0,0,0.9)] sm:px-5 sm:py-3.5"
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl bg-amber-200/75 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 sm:h-8 sm:w-8">
          <HiExclamationTriangle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 text-xs leading-relaxed sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-amber-900 dark:bg-amber-500/25 dark:text-amber-200">
              Service Notice
            </span>
            <p className="font-semibold text-amber-950 dark:text-amber-50">
              Website backend is no longer available
            </p>
          </div>
          <p className="mt-1 text-amber-900/90 dark:text-amber-100/90">
            Due to running out of resources and budget, our analysis backend has been shut down and no new songs can be analyzed online. You can still explore{' '}
            <a
              href="#recent-analyses"
              className="font-medium underline decoration-amber-600/60 underline-offset-2 transition-colors hover:text-amber-700 dark:decoration-amber-400/60 dark:hover:text-amber-200"
            >
              previously analyzed songs below
            </a>{' '}
            or self-host ChordMini locally from our{' '}
            <a
              href="https://github.com/ptnghia-j/ChordMiniApp"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline decoration-amber-600/60 underline-offset-2 transition-colors hover:text-amber-700 dark:decoration-amber-400/60 dark:hover:text-amber-200"
            >
              GitHub repository
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default BackendUnavailableBanner;
