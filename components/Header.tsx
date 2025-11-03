import React from 'react';
import { Heart } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-stone-200/80 sticky top-0 z-20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-rose-gold p-2 rounded-full text-white">
            <Heart className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-700">
            LuxConnect Wedding Suite
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;