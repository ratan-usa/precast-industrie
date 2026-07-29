"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Menu, X } from "lucide-react";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
            {/* Top Utility / Support Bar */}
            <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-800">
                <div className="max-w-9xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
                    <div className="flex items-center gap-6">
                        <a href="tel:+19893544111" className="flex items-center gap-2 hover:text-[#fd4d03] transition-colors">
                            <Phone className="w-3.5 h-3.5 text-[#fd4d03]" />
                            <span>+1 (800) 555-PRECAST (24/7 Support)</span>
                        </a>
                        <a href="mailto:sales@precastindustries.com" className="flex items-center gap-2 hover:text-[#fd4d03] transition-colors">
                            <Mail className="w-3.5 h-3.5 text-[#fd4d03]" />
                            <span>sales@precastindustries.com</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-4 font-semibold">
                        <Link href="#parts" className="hover:text-white transition-colors">Parts & Catalogs</Link>
                        <span>|</span>
                        <Link href="#login" className="text-[#fd4d03] hover:underline">Customer Login</Link>
                    </div>
                </div>
            </div>

            {/* Main Brand & Mega-Nav Bar */}
            <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <Image src="/logo.png" alt="Precast Industries Logo" width={300} height={100} className="h-14 w-auto" priority />
                </Link>

                {/* Desktop Links */}
                <nav className="hidden lg:flex items-center gap-8 font-semibold text-sm text-slate-800">
                    <Link href="#products" className="hover:text-[#004aad] transition-colors">Products</Link>
                    <Link href="#precast-forms" className="hover:text-[#004aad] transition-colors">Precast Forms</Link>
                    <Link href="#batching" className="hover:text-[#004aad] transition-colors">Batch Plants</Link>
                    <Link href="#robotics" className="hover:text-[#004aad] transition-colors">Robotics & Handling</Link>
                    <Link href="#why-us" className="hover:text-[#004aad] transition-colors">Why Precast Ind.</Link>
                    <Link href="#resources" className="hover:text-[#004aad] transition-colors">Resources</Link>
                </nav>

                {/* CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    <Link
                        href="#contact"
                        className="bg-[#004aad] hover:bg-[#003882] text-white font-bold px-5 py-2.5 rounded shadow transition-all text-xs uppercase tracking-wider"
                    >
                        Request Quote
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden p-2 text-slate-700"
                    aria-label="Toggle Navigation"
                >
                    {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 font-medium">
                    <Link href="#products" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">Products</Link>
                    <Link href="#precast-forms" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">Precast Forms</Link>
                    <Link href="#batching" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">Batch Plants</Link>
                    <Link href="#robotics" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">Robotics & Handling</Link>
                    <Link href="#why-us" onClick={() => setIsMobileMenuOpen(false)} className="block py-1">Why Precast Ind.</Link>
                    <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#fd4d03] pt-2 font-bold">Request Quote</Link>
                </div>
            )}
        </header>
    );
}