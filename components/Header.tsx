import { Button } from "@/components/ui/button"
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-secondary text-primary-foreground">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src="/dereinne-logo-multi.svg"
            alt="Dereinne Logo"
            className="h-12 md:h-14 w-auto"
          />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-end space-x-4 md:space-x-16">
          <a 
            href="mailto:meet@dereinne.com" 
            className="hover:text-primary transition-colors"
          >
            Contact Us
          </a>
          <a 
            href="/blog" 
            className="hover:text-primary transition-colors"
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
        className={`fixed top-0 left-0 w-full h-full bg-secondary z-40 transition-all duration-300 ease-in-out ${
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
            className="text-2xl hover:text-primary transition-colors py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </a>
          <a 
            href="/blog" 
            className="text-2xl hover:text-primary transition-colors py-2"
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
