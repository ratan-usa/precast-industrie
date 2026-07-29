"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ProductCategories() {
    const categories = [
        {
            title: "Precast Forms",
            image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80",
            description: "Manhole forms, barrier forms, utility boxes, adjustable box culvert equipment, and custom wet cast solutions.",
            link: "#precast-forms",
        },
        {
            title: "Batching Equipment",
            image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80",
            description: "Complete concrete batch plants, high-efficiency industrial mixers, and precision automated blend systems.",
            link: "#batching",
        },
        {
            title: "Robotics & Handling",
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80",
            description: "Automated material handlers, custom clamp grippers, vacuum systems, and intelligent pallet handling lines.",
            link: "#robotics",
        },
        {
            title: "Pipe Machines",
            image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80",
            description: "Advanced BiDi series production machines, vibrating table systems, and rugged industrial pipe testing equipment.",
            link: "#pipe-machines",
        },
    ];

    return (
        <section className="py-20 bg-slate-100">
            <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-xs uppercase font-bold tracking-widest text-[#fd4d03] mb-2">
                        Comprehensive Catalog
                    </h2>
                    <p className="text-3xl font-black text-[#004aad] tracking-tight">
                        Explore Our Product Categories
                    </p>
                    <div className="w-16 h-1 bg-[#fd4d03] mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-lg overflow-hidden shadow border border-slate-200 group hover:border-[#004aad] transition-all"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <div className="text-[#004aad] font-black text-lg mb-2 group-hover:text-[#fd4d03] transition-colors">
                                    {cat.title}
                                </div>
                                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                                    {cat.description}
                                </p>
                                <Link
                                    href={cat.link}
                                    className="inline-flex items-center text-xs font-bold text-[#004aad] hover:text-[#fd4d03]"
                                >
                                    View Systems <ChevronRight className="w-3.5 h-3.5 ml-1" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}