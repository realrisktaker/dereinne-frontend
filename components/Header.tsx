import { Button } from "@/components/ui/button"

const Header = () => {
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
        <nav className="flex items-center justify-end space-x-4 md:space-x-16">
          <a href="mailto:meet@dereinne.com" className="hover:text-primary transition-colors">
            Contact Us
          </a>
          <a href="/blog" className="hover:text-primary transition-colors">
            Blog
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
