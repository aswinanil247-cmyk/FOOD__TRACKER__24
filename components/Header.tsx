import React from 'react';
import { SparklesIcon } from '../constants';

interface HeaderProps {
  onReset: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <button onClick={onReset} className="flex items-center group">
             <span className="relative flex h-10 w-10">
                <SparklesIcon className="w-10 h-10 text-pink-500 group-hover:text-purple-500 transition-colors" />
             </span>
            <h1 className="text-2xl md:text-3xl font-bold ml-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 tracking-wide">
              MacroSight
            </h1>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
