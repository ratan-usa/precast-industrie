"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Play,
  ArrowRight,
  Building2,
  ShieldCheck,
  Layers,
  Award,
} from "lucide-react";

export default function PrecastIndustriesLanding() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-blue-50 text-[#003882]">

      <section className="relative bg-[#002b66] text-white min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover opacity-35"
          >
            {/* Direct video stream placeholder */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-primary-construction-site-41228-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 z-0 mix-blend-overlay opacity-30">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-[#002b66]/80" />
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Main Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 border border-secondary/40 text-secondary font-semibold text-xs tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              World Class Precast Concrete Engineering
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Building the Future with <span className="text-secondary">Precision Precast</span> Solutions
            </h1>

            <p className="text-lg text-slate-200 max-w-2xl leading-relaxed">
              Engineered strength meets architectural innovation. We manufacture high-performance precast concrete elements tailored for structural durability and mega-infrastructure projects.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="#products"
                className="bg-secondary hover:bg-[#e04302] text-white font-bold px-7 py-3.5 rounded-lg shadow-lg hover:shadow-orange-500/20 transition-all flex items-center gap-3 text-base"
              >
                Explore Products <ArrowRight className="w-5 h-5" />
              </Link>

              <button
                type="button"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-6 py-3.5 rounded-lg border border-white/20 transition-all flex items-center gap-3 text-base"
              >
                <Play className="w-5 h-5 fill-white text-white" /> Watch Virtual Plant Tour
              </button>
            </div>

            {/* Key Stats Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-secondary">25+</div>
                <div className="text-xs text-slate-300 font-medium uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-secondary">1,500+</div>
                <div className="text-xs text-slate-300 font-medium uppercase tracking-wider">Projects Completed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-secondary">100%</div>
                <div className="text-xs text-slate-300 font-medium uppercase tracking-wider">Quality Assured</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Showcase Card / Image Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80"
                  alt="Precast Wall Panels"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold bg-primary px-2.5 py-1 rounded text-white">
                  Structural Panels
                </span>
              </div>
              <div className="relative h-36 sm:h-40 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80"
                  alt="Concrete Beams"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold bg-secondary px-2.5 py-1 rounded text-white">
                  Heavy Beams
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="relative h-36 sm:h-40 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80"
                  alt="Plant Production"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002b66]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold bg-secondary px-2.5 py-1 rounded text-white">
                  Automated Plant
                </span>
              </div>
              <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 group">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"
                  alt="Precast Infrastructure"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002b66]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-bold bg-primary px-2.5 py-1 rounded text-white">
                  Civil Infrastructure
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-[#003882]">Custom Engineering</h4>
              <p className="text-xs text-slate-500 mt-1">Tailored architectural and structural components.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-[#003882]">ISO Certified Quality</h4>
              <p className="text-xs text-slate-500 mt-1">Tested for extreme strength and longevity.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-[#003882]">Rapid On-Site Assembly</h4>
              <p className="text-xs text-slate-500 mt-1">Reduces construction timelines by up to 50%.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-[#003882]">Industry Leader</h4>
              <p className="text-xs text-slate-500 mt-1">Award-winning precast concrete manufacturing.</p>
            </div>
          </div>
        </div>
      </section> */}



    </div>
  );
}