import React from 'react';
import { Link } from 'react-router-dom';

export default function ResourcesHero() {
  return (
    <div className="relative min-h-[80vh] bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
      <div className="container mx-auto px-8 py-20">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Resources That
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
              Empower Growth
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto">
            Case Studies • Blogs • E-Papers • White Papers • Videos — comprehensive knowledge hub
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition-colors duration-300 shadow-lg">
              → Explore Resources
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300">
              Subscribe for Updates
            </button>
          </div>

          {/* Trust Badge */}
          <p className="text-sm text-gray-400 pt-4">
            Trusted by <span className="text-blue-400 font-semibold">100+ clients</span> • Updated weekly with fresh insights
          </p>

        </div>
      </div>
    </div>
  );
}
