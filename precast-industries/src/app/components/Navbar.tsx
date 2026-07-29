"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall,
  Search,
  User,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {FaFacebook,FaLinkedin,FaYoutube,FaInstagram} from "react-icons/fa";
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm font-sans border-b border-blue-100">
      
      {/* ========================================================= */}
      {/* 1. TOP ANNOUNCEMENT BANNER                                 */}
      {/* ========================================================= */}
      <div className="bg-[#fd4d03] text-white text-xs sm:text-sm font-bold py-2 px-4 text-center tracking-wide border-b border-orange-600">
        ORDER YOUR <span className="font-extrabold">PARTS NOW</span> FOR{" "}
        <span className="font-extrabold">WINTER MAINTENANCE</span>!
      </div>

      {/* ========================================================= */}
      {/* 2. MAIN NAVBAR CONTAINER                                   */}
      {/* ========================================================= */}
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-10 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Section */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <Image
              src="/logo.png"
              alt="Precast Industries Logo"
              width={240}
              height={70}
              className="h-14 sm:h-16 w-auto object-contain"
              priority
            />
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-bold text-sm text-[#004aad]">
            <div className="relative group cursor-pointer py-2 flex items-center gap-1 hover:text-[#fd4d03] transition-colors">
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </div>

            <div className="relative group cursor-pointer py-2 flex items-center gap-1 hover:text-[#fd4d03] transition-colors">
              <span>Why Precast Ind.</span>
              <ChevronDown className="w-4 h-4" />
            </div>

            <div className="relative group cursor-pointer py-2 flex items-center gap-1 hover:text-[#fd4d03] transition-colors">
              <span>Resources</span>
              <ChevronDown className="w-4 h-4" />
            </div>

            <Link href="#careers" className="hover:text-[#fd4d03] transition-colors py-2">
              Careers
            </Link>

            <div className="relative group cursor-pointer py-2 flex items-center gap-1 hover:text-[#fd4d03] transition-colors">
              <span>Connect With Us</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </nav>

          {/* Right Action Utilities (Desktop) */}
          <div className="hidden lg:flex flex-col items-end gap-2">
            
            {/* Top Utility Row: Phone, Select Language, Socials */}
            <div className="flex items-center gap-4 text-xs font-semibold text-[#004aad]">
              
              {/* Phone */}
              <a
                href="tel:6314581111"
                className="flex items-center gap-1.5 hover:text-[#fd4d03] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#004aad]" />
                <span className="text-sm font-bold">631-458-1111</span>
              </a>

              {/* Language Selector */}
              <div className="relative">
                <select className="bg-white border border-[#004aad]/40 rounded px-2 py-0.5 text-xs text-[#004aad] font-semibold focus:outline-none focus:border-[#fd4d03]">
                  <option>Select Language</option>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-2 text-[#004aad] ml-1">
                <a href="#" aria-label="Facebook" className="hover:text-[#fd4d03] transition-colors">
                  <FaFacebook className="w-4 h-4 fill-current" />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:text-[#fd4d03] transition-colors">
                  <FaLinkedin className="w-4 h-4 fill-current" />
                </a>
                <a href="#" aria-label="YouTube" className="hover:text-[#fd4d03] transition-colors">
                  <FaYoutube className="w-4 h-4" />
                </a>
                <a href="#" aria-label="Instagram" className="hover:text-[#fd4d03] transition-colors">
                  <FaInstagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Bottom Utility Row: Search, Customer Login, Employee Login */}
            <div className="flex items-center gap-6 pt-1 text-xs font-bold text-[#004aad]">
              
              {/* Search Icon */}
              <button
                aria-label="Search"
                className="hover:text-[#fd4d03] transition-colors p-1"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Customer Login */}
              <Link
                href="#customer-login"
                className="flex items-center gap-1.5 hover:text-[#fd4d03] transition-colors leading-tight"
              >
                <User className="w-5 h-5 text-[#004aad]" />
                <div className="flex flex-col text-left">
                  <span>Customer</span>
                  <span>Login</span>
                </div>
              </Link>

              {/* Employee Login */}
              <Link
                href="#employee-login"
                className="flex items-center gap-1.5 hover:text-[#fd4d03] transition-colors leading-tight"
              >
                <User className="w-5 h-5 text-[#004aad]" />
                <div className="flex flex-col text-left">
                  <span>Employee</span>
                  <span>Login</span>
                </div>
              </Link>
            </div>

          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#004aad] hover:text-[#fd4d03]"
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>

        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. MOBILE MENU DROPDOWN                                    */}
      {/* ========================================================= */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-blue-200 px-6 py-4 space-y-4 font-bold text-[#004aad]">
          <div className="space-y-3">
            <Link href="#products" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 hover:text-[#fd4d03]">
              Products
            </Link>
            <Link href="#why-us" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 hover:text-[#fd4d03]">
              Why Precast Ind.
            </Link>
            <Link href="#resources" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 hover:text-[#fd4d03]">
              Resources
            </Link>
            <Link href="#careers" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 hover:text-[#fd4d03]">
              Careers
            </Link>
            <Link href="#connect" onClick={() => setIsMobileMenuOpen(false)} className="block py-1 hover:text-[#fd4d03]">
              Connect With Us
            </Link>
          </div>

          <div className="pt-4 border-t border-blue-100 space-y-3 text-xs">
            <a href="tel:6314581111" className="flex items-center gap-2 text-[#004aad]">
              <PhoneCall className="w-4 h-4 text-[#fd4d03]" />
              <span>631-458-1111</span>
            </a>
            <div className="flex gap-4 pt-2">
              <Link href="#customer-login" className="text-[#004aad] hover:text-[#fd4d03]">Customer Login</Link>
              <Link href="#employee-login" className="text-[#004aad] hover:text-[#fd4d03]">Employee Login</Link>
            </div>
          </div>
        </div>
      )}

    </header>
  );
}