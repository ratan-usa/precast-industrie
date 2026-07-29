"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface TradeShow {
  id: string
  title: string
  logoSrc: string
  booth?: string
  date: string
  location: string
  href: string
}

const tradeShowsData: TradeShow[] = [
  {
    id: '1',
    title: 'Precast & Masonry EXPO',
    logoSrc: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=800&auto=format&fit=crop',
    date: '22 OCTOBER 2026',
    location: 'Leicester, United Kingdom',
    href: '/tradeshows/precast-masonry-expo-2026',
  },
  {
    id: '2',
    title: 'World of Concrete',
    logoSrc: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH N637',
    date: '19 - 21 JANUARY 2027',
    location: 'Las Vegas, NV',
    href: '/tradeshows/world-of-concrete-2027',
  },
  {
    id: '3',
    title: 'Annual Concrete Conference',
    logoSrc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH TBD',
    date: '25 - 28 JANUARY 2027',
    location: 'Raleigh, NC',
    href: '/tradeshows/annual-conference-2027',
  },
  {
    id: '4',
    title: 'The Precast Show',
    logoSrc: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH 1601',
    date: '3 - 5 FEBRUARY 2027',
    location: 'Salt Lake City, UT',
    href: '/tradeshows/the-precast-show-2027',
  },
  {
    id: '5',
    title: 'International Precast Expo',
    logoSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH 402',
    date: '12 - 15 MARCH 2027',
    location: 'Chicago, IL',
    href: '/tradeshows/international-precast-2027',
  },
  {
    id: '6',
    title: 'Infrastructure & Pipe Summit',
    logoSrc: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH 810',
    date: '22 - 24 APRIL 2027',
    location: 'Atlanta, GA',
    href: '/tradeshows/infrastructure-summit-2027',
  },
  {
    id: '7',
    title: 'Global Construction Tech Expo',
    logoSrc: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH 1205',
    date: '18 - 20 MAY 2027',
    location: 'Toronto, Canada',
    href: '/tradeshows/global-contech-2027',
  },
  {
    id: '8',
    title: 'Canadian Concrete & Masonry Fair',
    logoSrc: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=800&auto=format&fit=crop',
    booth: 'BOOTH 304',
    date: '10 - 12 JUNE 2027',
    location: 'Montreal, Canada',
    href: '/tradeshows/canadian-concrete-2027',
  },
]

export default function TradeShowsSection() {
  const [showAll, setShowAll] = useState(false)

  // Shows first 4 items by default; reveals all 8 when toggled
  const visibleShows = showAll ? tradeShowsData : tradeShowsData.slice(0, 4)

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-9xl mx-auto w-full">
      
      {/* Section Header */}
      <div className="flex items-baseline justify-between mb-8 pb-3 border-b-2 border-[#004aad]/20">
        <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#004aad] tracking-tight">
          Trade Shows
        </h2>
        
        {/* Header Toggle Link */}
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-bold uppercase text-[#004aad] hover:text-[#fd4d03] underline underline-offset-4 transition-colors"
        >
          {showAll ? 'Show Less' : 'See All Trade Shows'}
        </button>
      </div>

      {/* Trade Shows Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleShows.map((show) => (
          <Link key={show.id} href={show.href} className="group block h-full">
            <Card className="h-full border border-slate-200 rounded-none shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden bg-white">
              <CardContent className="p-0 flex flex-col h-full">
                
                {/* Unsplash Image / Logo Container */}
                <div className="relative w-full aspect-[4/3] bg-[#f4f4f6] overflow-hidden border-b border-slate-100">
                  <Image
                    src={show.logoSrc}
                    alt={show.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Overlay for brand color tint */}
                  <div className="absolute inset-0 bg-[#004aad]/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Event Details */}
                <div className="p-5 flex flex-col justify-between grow space-y-3">
                  <div>
                    <h3 className="text-base font-extrabold uppercase text-[#004aad] group-hover:text-[#fd4d03] transition-colors leading-snug mb-1">
                      {show.title}
                    </h3>

                    {show.booth && (
                      <span className="inline-block text-xs font-black tracking-widest text-[#004aad] uppercase mb-1 bg-[#004aad]/10 px-2 py-0.5">
                        {show.booth}
                      </span>
                    )}

                    <span className="block text-xs font-extrabold uppercase text-[#fd4d03] tracking-wider mt-1">
                      {show.date}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-[#004aad]/80">
                    {show.location}
                  </p>
                </div>

              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Bottom Show More Button */}
      <div className="mt-10 flex justify-center">
        <Button
          onClick={() => setShowAll(!showAll)}
          variant="outline"
          size="lg"
          className="border-2 border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white uppercase font-bold tracking-wider px-8 py-6 rounded-none transition-all duration-300 flex items-center gap-2"
        >
          {showAll ? (
            <>
              Show Less <ChevronUp className="w-5 h-5 text-[#fd4d03]" />
            </>
          ) : (
            <>
              See All Trade Shows <ChevronDown className="w-5 h-5 text-[#fd4d03]" />
            </>
          )}
        </Button>
      </div>

    </section>
  )
}