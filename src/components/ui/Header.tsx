"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const Header = () => {
  // Use undefined as initial state to avoid hydration mismatch
  const [isMenuOpen, setIsMenuOpen] = useState<boolean | undefined>(undefined);
  
  // Initialize state on client-side only
  useEffect(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative h-10 w-40">
              <span className="font-montserrat font-bold text-xl text-isri-orange">ISRI Shuangdi</span>
              {/* Replace with actual logo when available */}
              {/* <Image src="/logo.png" alt="ISRI Shuangdi Spring Co., LTD" fill className="object-contain" /> */}
            </div>
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-isri-orange"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen === true ? (
              <svg className="h-6 w-6 text-isri-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-isri-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="font-medium text-text hover:text-isri-orange">
              Home
            </Link>
            <Link href="/products" className="font-medium text-text hover:text-isri-orange">
              Products
            </Link>
            <Link href="/about" className="font-medium text-text hover:text-isri-orange">
              About Us
            </Link>
            <Link href="/technology" className="font-medium text-text hover:text-isri-orange">
              Technology
            </Link>
            <Link href="/contact" className="font-medium text-text hover:text-isri-orange">
              Contact
            </Link>
          </nav>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen === true && (
          <nav className="md:hidden mt-4 space-y-3 pb-3">
            <Link href="/" className="block font-medium text-text hover:text-isri-orange">
              Home
            </Link>
            <Link href="/products" className="block font-medium text-text hover:text-isri-orange">
              Products
            </Link>
            <Link href="/about" className="block font-medium text-text hover:text-isri-orange">
              About Us
            </Link>
            <Link href="/technology" className="block font-medium text-text hover:text-isri-orange">
              Technology
            </Link>
            <Link href="/contact" className="block font-medium text-text hover:text-isri-orange">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
