"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa";
import { ChevronRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="bg-[#004aad] text-white pt-12 pb-8 px-4 sm:px-6 lg:px-12 font-sans border-t-4 border-[#fd4d03]">
      <div className="max-w-9xl mx-auto">
        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-12">
          
          {/* Column 1: Logo & Address */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block bg-white px-4 py-2 rounded shadow-sm">
              <Image
                src="/logo.png"
                alt="Precast Industries Logo"
                width={260}
                height={70}
                className="h-24  w-auto object-contain"
                priority
              />
            </Link>

            <div className="text-sm space-y-4 text-blue-100 font-normal leading-relaxed">
              <div>
                <p>105 MAXES ROAD</p>
                <p>MELVILLE, NY 11737, USA</p>
                <p>Ph: 631 458 1111</p>
              </div>
              <div>
                <p>850 NW FEDERAL HWY</p>
                <p>STUART, FL 34994</p>
                <p>Ph: (772) 297-0700</p>
              </div>
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-2 text-sm font-medium text-blue-100">
              <li><Link href="#products" className="hover:text-[#fd4d03] transition-colors">Products</Link></li>
              <li><Link href="#parts" className="hover:text-[#fd4d03] transition-colors">Parts</Link></li>
              <li><Link href="#resources" className="hover:text-[#fd4d03] transition-colors">Resources</Link></li>
              <li><Link href="#support" className="hover:text-[#fd4d03] transition-colors">24/7 Support</Link></li>
              <li><Link href="#customer-login" className="hover:text-[#fd4d03] transition-colors">Customer Login</Link></li>
              <li><Link href="#employee-login" className="hover:text-[#fd4d03] transition-colors">Employee Login</Link></li>
            </ul>
          </div>

          {/* Column 3: Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-2 text-sm font-medium text-blue-100">
              <li><Link href="#why-us" className="hover:text-[#fd4d03] transition-colors">Why Precast Ind.</Link></li>
              <li><Link href="#employee-owned" className="hover:text-[#fd4d03] transition-colors">Employee-Owned</Link></li>
              <li><Link href="#history" className="hover:text-[#fd4d03] transition-colors">History</Link></li>
              <li><Link href="#safety" className="hover:text-[#fd4d03] transition-colors">Precast is Safety</Link></li>
              <li><Link href="#careers" className="hover:text-[#fd4d03] transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Column 4: Links */}
          <div className="lg:col-span-2">
            <ul className="space-y-2 text-sm font-medium text-blue-100">
              <li><Link href="#connect" className="hover:text-[#fd4d03] transition-colors">Connect with Us</Link></li>
              <li><Link href="#trade-shows" className="hover:text-[#fd4d03] transition-colors">Trade Shows</Link></li>
              <li><Link href="#news" className="hover:text-[#fd4d03] transition-colors">Precast News</Link></li>
            </ul>
          </div>

          {/* Column 5: Social & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-4 text-white">
              <a href="#" aria-label="Facebook" className="hover:text-[#fd4d03] transition-colors">
                <FaFacebook className="w-5 h-5 fill-current" />
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:text-[#fd4d03] transition-colors">
                <FaLinkedin className="w-5 h-5 fill-current" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-[#fd4d03] transition-colors">
                <FaYoutube className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-[#fd4d03] transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-blue-50">
                Get the latest news and more.
              </p>
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  required
                  className="w-full bg-white/10 border border-white/60 rounded-none px-3 py-2 text-xs text-white placeholder-blue-200 focus:outline-none focus:border-[#fd4d03] focus:bg-white/20 transition-all pr-9"
                />
                <button
                  type="submit"
                  aria-label="Submit Email"
                  className="absolute right-1 p-1 text-white hover:text-[#fd4d03] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/20 text-xs text-blue-100 font-normal">
          © Copyright {new Date().getFullYear()} PRECAST INDUSTRIES All Rights Reserved
        </div>
      </div>
    </footer>
  );
}