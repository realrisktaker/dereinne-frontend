"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full h-20 bg-gray-200 text-gray-800 border-b border-gray-300">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src="/dereinne-logo-black.svg"
            alt="Dereinne Logo"
            // className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto"
            width = "200"
          />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center justify-end space-x-4 md:space-x-6 lg:space-x-8">
          <a 
            href="#"
            className="hover:text-green-500 transition-colors text-sm sm:text-base"
          >
            Home
          </a>
          <a 
            href="/about"
            className="hover:text-green-500 transition-colors text-sm sm:text-base"
          >
            About
          </a>
          <a 
            href="/blog"
            className="hover:text-green-500 transition-colors text-sm sm:text-base"
          >
            Blog
          </a>
          <a 
            href="mailto:meet@dereinne.com"
            className="hover:text-green-500 transition-colors text-sm sm:text-base"
          >
            Contact
          </a>
          <Button 
            className="bg-[#7bba91]/90 hover:bg-[#6aa87a]/90 text-white border-2 border-white py-2 px-4 rounded-lg shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
            onClick={(e) => {
              e.preventDefault();
              (window as any).zforms_open_window('https://forms.zohopublic.com/meetdere1/form/DereinneWebsiteForm/formperma/YDDNDdCX0IwAhNthztw0MID4axLJB9Dl6BpRXPmYluQ', 648, 700);
            }}
          >
            Contact sales
          </Button>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden text-gray-800 focus:outline-none z-50 ${isMenuOpen ? 'invisible' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {!isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div 
        className={`fixed top-0 left-0 w-full h-full bg-white/90 backdrop-blur-lg z-40 transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        } md:hidden`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
          <button 
            className="absolute top-6 right-6 text-gray-800 focus:outline-none"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg 
              className="w-8 h-8" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <a 
            href="#"
            className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-gray-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </a>
          <a 
            href="/about"
            className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-gray-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </a>
          <a 
            href="/blog"
            className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-gray-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </a>
          <a 
            href="mailto:meet@dereinne.com"
            className="text-lg sm:text-xl md:text-2xl text-gray-800 hover:text-gray-600 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header;