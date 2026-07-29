import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { PhoneCall } from 'lucide-react'

export default function BannersSection() {
    return (
        <section className="my-8 max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">

                {/* Banner 1: Why Precast Industries - Safety */}
                <Card className="lg:col-span-2 overflow-hidden border-none shadow-md rounded-none bg-[#fd4d03] text-white flex flex-col justify-between">
                    <CardContent className="p-0 flex flex-col md:flex-row h-full min-h-[16rem]">
                        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center items-start">
                            <span className="bg-[#004aad] text-white text-[0.7rem] font-extrabold uppercase tracking-widest px-2.5 py-1 mb-3">
                                Why Precast Industries
                            </span>
                            <h2 className="text-2xl md:text-3xl font-black uppercase leading-tight mb-6">
                                Precast Industries Is Safety
                            </h2>
                            <Link
                                href="https://Precast Industries.com/why-Precast Industries/Precast Industries-is-safety-focused"
                                className={cn(buttonVariants(), "bg-[#004aad] text-white hover:bg-white hover:text-[#004aad] font-semibold transition-colors rounded-none")}
                            >
                                Learn More
                            </Link>
                        </div>
                        <div className="relative w-full md:w-1/2 min-h-[12rem] md:min-h-full">
                            <Image
                                src="https://bes.bwdcdn.com/_t/Other-Images/_AUTOxAUTO_crop_center-center_none/DSC00931.jpg"
                                alt="Precast Industries Safety"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Banner 2: 24/7 Support Hotline */}
                <Card className="lg:col-span-2 overflow-hidden border-none shadow-md rounded-none bg-[#004aad] text-white flex flex-col justify-between">
                    <CardContent className="p-6 md:p-8 flex items-center justify-between h-full min-h-[16rem]">
                        <div className="relative w-1/2 h-32 rounded-lg overflow-hidden border-2 border-white/20">
                            <Image
                                src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80"
                                alt="24/7 365 Support"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="w-1/2 flex flex-col items-center justify-center text-center pl-4">
                            <a
                                href="tel:6314581111"
                                className="text-xl md:text-2xl font-bold tracking-tight mb-4 hover:text-[#fd4d03] transition-colors"
                            >
                                631-458-1111
                            </a>
                            <div className="w-14 h-14 rounded-full bg-[#1B79EE] flex items-center justify-center shadow-lg">
                                <PhoneCall className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Banner 3: Parts Catalog */}
                <Card className="lg:col-span-2 overflow-hidden border-none shadow-md rounded-none bg-[#fd4d03] text-white flex flex-col justify-between">
                    <CardContent className="p-0 flex flex-col md:flex-row h-full min-h-[16rem]">
                        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center items-start">
                            <span className="bg-[#004aad] text-white text-[0.7rem] font-extrabold uppercase tracking-widest px-2.5 py-1 mb-3">
                                Why Precast Industries
                            </span>
                            <h2 className="text-2xl md:text-3xl font-black uppercase leading-tight mb-6">
                                Parts Catalog
                            </h2>
                            <Link
                                href="https://bes.bwdcdn.com/Parts-and-Accessories-Catalogs/Precast IndustriesPartsCatalog-Oct2025.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(buttonVariants(), "bg-[#004aad] text-white hover:bg-white hover:text-[#004aad] font-semibold transition-colors rounded-none")}
                            >
                                Download
                            </Link>
                        </div>
                        <div className="relative w-full md:w-1/2 min-h-[12rem] md:min-h-full">
                            <Image
                                src="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80"
                                alt="Parts catalog"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Banner 4: Full-Width Hiring CTA */}
                <Card className="lg:col-span-6 overflow-hidden border-none shadow-md rounded-none bg-[#004aad] text-white">
                    <CardContent className="p-0 flex flex-col lg:flex-row min-h-[18rem]">
                        <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center items-start z-10">
                            <h2 className="text-3xl lg:text-4xl font-black uppercase mb-4 tracking-tight">
                                Now Hiring!
                            </h2>
                            <p className="text-white/90 text-base lg:text-lg mb-6 max-w-xl leading-relaxed">
                                Precast Industries is a people-driven company that emphasizes innovation in the concrete products industry. Our company is employee-owned.
                                <br />
                                <strong className="text-white font-bold">Join our team today to start your new journey.</strong>
                            </p>
                            <Link
                                href="https://Precast Industries.com/careers"
                                className={cn(buttonVariants({ size: "lg" }), "bg-[#fd4d03] text-white hover:bg-white hover:text-[#fd4d03] font-bold uppercase transition-all duration-300 rounded-none px-8")}
                            >
                                See Open Positions
                            </Link>
                        </div>
                        <div className="relative w-full lg:w-1/2 min-h-[16rem] lg:min-h-full">
                            <Image
                                src="https://bes.bwdcdn.com/_t/Other-Images/_AUTOxAUTO_crop_center-center_none/join-our-team.jpg"
                                alt="Join our team"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </CardContent>
                </Card>

            </div>
        </section>
    )
}