"use client";

import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: '#FF6600' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-montserrat font-bold text-xl mb-4">Zhejiang ISRI Shuangdi Spring Co., LTD</h3>
            <p className="text-white/80 mb-4">
              A joint venture between ISINGHUASEN Group and Zhejiang Shuangdi Spring Co., Ltd.
            </p>
            <p className="text-white/80">
              Innovation in concepts, technology, and management — guided by people-oriented principles.
            </p>
          </div>
          
          <div>
            <h4 className="text-micro-header uppercase tracking-wider font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/80 hover:text-white/100">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/80 hover:text-white/100">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-white/100">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/technology" className="text-white/80 hover:text-white/100">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-white/100">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-micro-header uppercase tracking-wider font-semibold mb-4">Certifications</h4>
            <ul className="space-y-2">
              <li className="text-white/80">IATF16949</li>
              <li className="text-white/80">ISO14001</li>
              <li className="text-white/80">ISO45001</li>
              <li className="text-white/80">ISO50001</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-micro-header uppercase tracking-wider font-semibold mb-4">Contact</h4>
            <address className="not-italic text-white/80 space-y-2">
              <p>Zhejiang Province, China</p>
              <p>Email: <a href="mailto:info@isri-shuangdi.com" className="hover:text-white transition-colors">info@isri-shuangdi.com</a></p>
              <p>Phone: +86 XXX XXX XXXX</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60">
            &copy; 2025 Zhejiang ISRI Shuangdi Spring Co., LTD. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
