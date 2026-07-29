import React from 'react'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface HeroSectionProps {
    titleText1?: string
    titleText2?: string
    ctaText?: string
    ctaHref?: string
    videoSrc?: string
}

export default function HeroSection({
    titleText1 = 'Quality Concrete Products',
    titleText2 = 'Production Systems',
    ctaText = 'Learn More',
    ctaHref = 'https://Precast Industries.com/why-Precast Industries',
    videoSrc = '/video/159344_Cityscape River Harbor Skyscrapers_By_Hugo_Will_Artlist_HD.mp4',
}: HeroSectionProps) {
    return (
        <section className="relative isolate overflow-hidden max-w-9xl mx-auto w-full">
            {/* Content Container */}
            <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center text-center pt-28 pb-10 min-h-[25rem] py-[5.5rem]">

                    {/* Main Headline */}
                    <div className="mb-9 md:mb-6 max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight text-white leading-tight">
                            <span className="block">
                                Quality <span className="text-[#fd4d03]">Concrete Products</span>
                            </span>
                            <span className="block mt-2">
                                <span className="text-[#fd4d03]">Production</span> Systems
                            </span>
                        </h1>
                    </div>

                    {/* Action Call / Button using shadcn/ui pattern */}
                    <div className="mt-4">
                        <Link
                            href={ctaHref}
                            className={cn(
                                buttonVariants({ size: "lg" }),
                                "bg-white text-[#004aad] hover:bg-[#004aad] hover:text-white border-2 border-white transition-all duration-300 font-semibold text-lg px-8 py-6 rounded-md shadow-lg"
                            )}
                        >
                            {ctaText}
                        </Link>
                    </div>

                </div>
            </div>

            {/* Background Video & Color Overlay */}
            <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                <video
                    className="h-full w-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    src={videoSrc}
                />
                {/* Brand Blue Multiply Overlay replaces the forbidden dark grey/black overlay */}
                <div
                    className="absolute inset-0 bg-[#004aad] mix-blend-multiply opacity-70"
                    aria-hidden="true"
                />
            </div>
        </section>
    )
}