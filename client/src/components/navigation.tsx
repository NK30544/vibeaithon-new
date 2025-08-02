import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useLocation } from "wouter";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const handleNavClick = (href: string) => {
    if (href.startsWith('/')) {
      // This is a page route
      setLocation(href);
    } else {
      // This is a section scroll on current page
      // Only scroll if we're on the home page
      if (location === '/') {
        const element = document.getElementById(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // Navigate to home page first, then scroll
        setLocation('/');
        setTimeout(() => {
          const element = document.getElementById(href);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    }
    setIsOpen(false);
  };

  const navLinks = [
    { label: "About", href: "about" },
    { label: "Journey", href: "journey" },
    { label: "Why Join", href: "why-participate" },
    { label: "Gallery", href: "/gallery" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-slate-900">
              vibe<span className="text-red-500">AI</span>thon
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-gray-700 hover:text-blue-500 px-3 py-2 text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("contact")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
              style={{ 
                backgroundColor: '#3b82f6 !important', 
                color: 'white !important',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Get Notified
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className="text-gray-700 hover:text-blue-500 py-2 text-left font-medium transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                  <button
                    onClick={() => handleNavClick("contact")}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors mt-4 font-medium"
                    style={{ 
                      backgroundColor: '#3b82f6 !important', 
                      color: 'white !important',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    Get Notified
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
