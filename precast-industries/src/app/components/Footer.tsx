"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t-4 border-[#fd4d03]">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="mb-4">
              <Link href="/" className="inline-block">
                <Image src="/logo.png" alt="Precast Industries Logo" width={400} height={130} className="h-20 md:h-24 w-auto" />
              </Link>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Dedicated to innovation, product durability, and round-the-clock support in the global precast and concrete products industry.
            </p>
          </div>

          <div>
            <h4 className="text-[#fd4d03] font-bold text-xs uppercase tracking-wider mb-4">Product Lines</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link href="#" className="hover:text-white transition-colors">Precast Forms & Molds</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Batching Plants & Mixers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Robotic Material Handlers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Pipe Production Equipment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#fd4d03] font-bold text-xs uppercase tracking-wider mb-4">Resources & Support</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link href="#" className="hover:text-white transition-colors">Parts Catalogs</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Equipment Manuals</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">24/7 Field Service & Training</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Safety Protocols</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#fd4d03] font-bold text-xs uppercase tracking-wider mb-4">Locations</h4>
            <div className="text-xs text-slate-300 leading-relaxed space-y-4">
              <p>
                105 MAXES ROAD<br />
                MELVILLE, NY 11737, USA<br />
                Ph: 631 458 1111
              </p>
              <p>
                850 NW FEDERAL HWY<br />
                STUART, FL 34994<br />
                Ph: (772) 297-0700
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800 text-[10px] text-slate-400">
              © {new Date().getFullYear()} Precast Industries. All Rights Reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}