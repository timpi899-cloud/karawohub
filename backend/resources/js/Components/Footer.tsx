import React from 'react';
import { Link } from '@inertiajs/react';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 tracking-widest text-white">KARAWOHUB</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Destinasi utama untuk fashion Karawo modern dan keanggunan abadi khas Gorontalo.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Shop</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/shop" className="hover:text-red-500 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/women" className="hover:text-red-500 transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/men" className="hover:text-red-500 transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/accessories" className="hover:text-red-500 transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/sale" className="hover:text-red-500 transition-colors">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Help</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Customer Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe untuk mendapatkan penawaran eksklusif dan update terbaru.
            </p>
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded focus:outline-none focus:border-red-500 text-white placeholder:text-gray-500"
              />
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} KarawoHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}