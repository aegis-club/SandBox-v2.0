import React, { useState } from 'react';
import { Menu, X, Trophy } from 'lucide-react';

import logo from '../assets/logo.png';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const path = window.location.pathname;
  const isSubPage = path.startsWith('/selected-participants') || path.startsWith('/winners');
  const homePrefix = isSubPage ? '/#' : '#';

  const links = [
    { name: 'Home', href: `${homePrefix}hero` },
    { name: 'Sponsors', href: `${homePrefix}sponsors` },
    { name: 'About', href: `${homePrefix}about` },
    { name: 'Tracks', href: `${homePrefix}tracks` },
    { name: 'Schedule', href: `${homePrefix}schedule` },
    { name: 'Gallery', href: `${homePrefix}gallery` },
    { name: 'FAQ', href: `${homePrefix}faq` },
    { name: 'Venue', href: `${homePrefix}venue` },
    { name: 'Selected Teams', href: '/selected-participants' },
    { name: 'Winners', href: '/winners' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#fffbeb] border-b-4 border-black font-bold">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        <a href="#" className="block hover:opacity-80 transition-opacity duration-200">
          <img src={logo} alt="Sandbox Logo" className="h-12 md:h-14 w-auto" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-4 xl:space-x-6 whitespace-nowrap">
          {links.map((link) =>
            link.href === '/winners' ? (
              <a
                key={link.name}
                href={link.href}
                aria-current={path.startsWith('/winners') ? 'page' : undefined}
                className="text-lg xl:text-xl bg-[#FFDE59] border-2 border-black px-2 -rotate-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 hover:bg-[#FF66C4] transition-all inline-flex items-center gap-1"
              >
                <Trophy size={18} strokeWidth={3} />
                {link.name}
              </a>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-lg xl:text-xl hover:text-pink-500 hover:underline decoration-4 underline-offset-4 transition-colors"
              >
                {link.name}
              </a>
            )
          )}
          <a href="/brochure.pdf" download="SandBox_v2.0_Brochure.pdf" className="neo-button text-sm bg-blue-300">
            Brochure
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden border-2 border-black p-1 hover:bg-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-[60px] bg-[#fffbeb] border-b-4 border-black transition-all duration-300 ease-in-out z-40 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col p-6 space-y-4 text-center">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-2xl font-black uppercase transition-colors py-2 border-2 ${link.href === '/winners'
                ? 'bg-[#FFDE59] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-flex items-center justify-center gap-2'
                : 'hover:bg-[#FFDE59] border-transparent hover:border-black'
                }`}
              onClick={() => setIsOpen(false)}
            >
              {link.href === '/winners' && <Trophy size={22} strokeWidth={3} />}
              {link.name}
            </a>
          ))}
          <a
            href="/brochure.pdf"
            download="SandBox_v2.0_Brochure.pdf"
            className="neo-button bg-blue-300 text-xl py-3 mt-4"
            onClick={() => setIsOpen(false)}
          >
            Brochure
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
