import React, { useState } from 'react';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void }> = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="text-white hover:text-gray-300 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium"
  >
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="bg-black sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#home" className="text-white text-2xl font-bold">
              Blue Horizon Marketing
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink href="#services">Services</NavLink>
              <NavLink href="#about">About Us</NavLink>
              <NavLink href="#contact">Contact</NavLink>
              <a
                href="mailto:quote@bluehorizon.com"
                className="bg-white text-black hover:bg-gray-200 transition-colors duration-300 px-4 py-2 rounded-md text-sm font-semibold shadow"
              >
                Request a Quote
              </a>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-black">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            <NavLink href="#services" onClick={closeMenu}>Services</NavLink>
            <NavLink href="#about" onClick={closeMenu}>About Us</NavLink>
            <NavLink href="#contact" onClick={closeMenu}>Contact</NavLink>
            <a
              href="mailto:quote@bluehorizon.com"
              onClick={closeMenu}
              className="block bg-white text-black hover:bg-gray-200 transition-colors duration-300 px-4 py-2 rounded-md text-sm font-semibold shadow mx-4 my-2"
            >
              Request a Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
