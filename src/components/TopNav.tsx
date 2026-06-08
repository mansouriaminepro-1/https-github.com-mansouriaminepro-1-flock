import React from 'react';
import { Bell, Search } from 'lucide-react';

const mainLinks = [
  { label: 'About', active: false },
  { label: 'Classroom', active: false },
  { label: 'Community', active: true },
  { label: 'Members', active: false },
  { label: 'Events', active: false },
];

export function TopNav() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-flock-border">
      <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-12 h-full">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <img 
              src="https://i.ibb.co/YBqjc92v/97926b6b-ced0-4ef0-b461-d9322b4621a8.png" 
              alt="FLOCK" 
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8 h-full">
            {mainLinks.map((link) => (
              <a
                key={link.label}
                href="#"
                className={`text-sm font-semibold transition-colors h-full flex items-center border-b-2 ${
                  link.active 
                    ? 'border-flock-text text-flock-text pt-[2px]' 
                    : 'border-transparent text-flock-muted hover:text-flock-text'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-flock-muted" size={16} />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-48 xl:w-64 bg-white border border-flock-border rounded-[8px] pl-9 pr-4 py-1.5 text-sm md:text-[13px] font-medium text-flock-text placeholder:text-flock-muted focus:outline-none focus:ring-1 focus:ring-flock-text"
            />
          </div>
          <button className="text-flock-muted hover:text-flock-text transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-flock-text rounded-full border border-white"></span>
          </button>
          <button className="w-8 h-8 rounded-full overflow-hidden border border-flock-border hover:opacity-80 transition-opacity">
            <img 
              src="https://i.pravatar.cc/150?u=a042581f4e29026024d" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </button>
        </div>

      </div>
    </nav>
  );
}
