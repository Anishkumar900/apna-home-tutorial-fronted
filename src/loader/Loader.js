import React from 'react';
import { motion } from 'framer-motion';

// Professional full-screen loader for Apna Home Tutorial
export default function Loader({ message = 'Loading Apna Home Tutorial...', showLogo = true }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-cyan-50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-lg mx-6 p-8 rounded-2xl shadow-2xl bg-white/90 border border-slate-200"
      >
        <div className="flex flex-col items-center gap-8">
          {/* Logo + Title */}
          {showLogo && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-lg animate-bounce">
                <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 12c0 4.97 4.03 9 9 9s9-4.03 9-9-4.03-9-9-9S3 7.03 3 12z" opacity="0.15" />
                  <path d="M7 12a5 5 0 0 1 5-5v10a5 5 0 0 1-5-5z" fill="white" />
                </svg>
              </div>
              <h1 className="text-2xl font-semibold text-slate-800">Apna Home Tutorial</h1>
              <p className="text-sm text-slate-500">Making your space ready...</p>
            </div>
          )}

          {/* Animated Circular Loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
            className="w-24 h-24 border-4 border-t-transparent border-emerald-400 rounded-full shadow-md"
          />

          {/* Progress Bar */}
          <div className="w-full">
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                className="h-full w-1/2 bg-gradient-to-r from-emerald-400 to-cyan-400"
              />
            </div>
          </div>

          {/* Message */}
          <div className="text-center">
            <p className="text-sm text-slate-600">{message}</p>
            <p className="mt-1 text-xs text-slate-400">Please wait a moment while we prepare everything for you.</p>
          </div>

          {/* Fallback Actions */}
          {/* <div className="flex items-center gap-4">
            <button
              className="px-4 py-2 rounded-full text-sm font-medium shadow-sm bg-white/70 border border-slate-200 hover:scale-105 transition-transform"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
            <button
              className="px-4 py-2 rounded-full text-sm font-medium bg-emerald-500 text-white shadow hover:brightness-105 transition"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to top
            </button>
          </div> */}
        </div>
      </motion.div>
    </div>
  );
}