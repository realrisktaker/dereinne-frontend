import { Button } from "@/components/ui/button"
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-white/10 backdrop-blur-lg text-primary-foreground border-b border-white/20 sm:bg-white/20 sm:backdrop-blur-xl">
      <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src="/dereinne-logo-multi.svg"
            alt="Dereinne Logo"
            className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto"
          />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center justify-end space-x-2 md:space-x-8 lg:space-x-16">
          <a 
            href="mailto:meet@dereinne.com" 
            className="hover:text-primary transition-colors text-sm sm:text-base"
          >
            Contact Us
          </a>
          <a 
            href="/blog" 
            className="hover:text-primary transition-colors text-sm sm:text-base"
          >
            Blog
          </a>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden text-primary focus:outline-none z-50 ${isMenuOpen ? 'invisible' : ''}`}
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
            className="absolute top-6 right-6 text-primary focus:outline-none"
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
            href="mailto:meet@dereinne.com" 
            className="text-lg sm:text-xl md:text-2xl text-primary hover:text-primary/80 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </a>
          <a 
            href="/blog" 
            className="text-lg sm:text-xl md:text-2xl text-primary hover:text-primary/80 transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
