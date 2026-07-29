"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative bg-[#004aad] text-white min-h-[80vh] flex items-center overflow-hidden">
            {/* Visual Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80"
                    alt="Precast Facility"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#004aad] via-[#004aad]/90 to-[#002b66]/80" />
            </div>

            <div className="relative z-10 max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Text Area */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#fd4d03] text-white font-bold text-xs uppercase tracking-widest">
                        Heavy-Duty Infrastructure Solutions
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
                        Quality Concrete Products & <span className="text-[#fd4d03]">Production Systems</span>
                    </h1>

                    <p className="text-lg text-slate-100 max-w-2xl leading-relaxed font-normal">
                        Engineered for absolute longevity. We supply world-class precast production machinery, specialized steel forms, batching plants, and automated handling solutions globally.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                            href="#products"
                            className="bg-[#fd4d03] hover:bg-[#d94102] text-white font-bold px-7 py-3.5 rounded shadow-lg transition-all flex items-center gap-2 text-sm uppercase tracking-wider"
                        >
                            Explore Product Catalog <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button
                            type="button"
                            className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded border border-white/30 transition-all flex items-center gap-2 text-sm uppercase tracking-wider"
                        >
                            <Play className="w-4 h-4 fill-white" /> Watch Machinery in Action
                        </button>
                    </div>
                </div>

                {/* Featured Machinery Card */}
                <div className="lg:col-span-5">
                    <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20 shadow-2xl">
                        <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white/10 group aspect-video">
                            <img
                                src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80"
                                alt="Precast Form System"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#002b66] p-6">
                                <span className="text-xs font-bold text-[#fd4d03] uppercase tracking-wider">Featured System</span>
                                <h3 className="text-xl font-bold text-white mt-1">Advanced Precast Battery & Form Systems</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}