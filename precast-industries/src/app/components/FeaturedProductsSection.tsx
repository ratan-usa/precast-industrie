"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface Product {
  id: string
  title: string
  category?: string
  imageSrc: string
  href: string
}

const featuredProductsData: Product[] = [
  {
    id: '1',
    title: 'Custom Precast Molds',
    category: 'Forms & Molds',
    imageSrc: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop',
    href: '/products/molds',
  },
  {
    id: '2',
    title: 'Servopac® Infinity',
    category: 'Production Machines',
    imageSrc: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    href: '/products/servopac-infinity',
  },
  {
    id: '3',
    title: 'Servopac® Select',
    category: 'Production Machines',
    imageSrc: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?q=80&w=800&auto=format&fit=crop',
    href: '/products/servopac-select',
  },
  {
    id: '4',
    title: 'PTS Finger Car System',
    category: 'Handling Systems',
    imageSrc: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=800&auto=format&fit=crop',
    href: '/products/pts-finger-car-system',
  },
  {
    id: '5',
    title: 'APEX™ Series BiDi®',
    category: 'Pipe Machines',
    imageSrc: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=800&auto=format&fit=crop',
    href: '/products/apex-series-bidi',
  },
  {
    id: '6',
    title: 'Adjustable Box Culvert Form',
    category: 'Forms & Molds',
    imageSrc: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    href: '/products/adjustable-box-culvert',
  },
  {
    id: '7',
    title: 'Precast Table System',
    category: 'Tables & Systems',
    imageSrc: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    href: '/products/precast-table-system',
  },
  {
    id: '8',
    title: 'Easy Blend Batching Plant',
    category: 'Batching Equipment',
    imageSrc: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    href: '/products/easy-blend-batching',
  },
]

export default function FeaturedProductsSection() {
  const [showAll, setShowAll] = useState(false)

  // Shows first 5 items initially, expands to show all 8
  const visibleProducts = showAll ? featuredProductsData : featuredProductsData.slice(0, 5)

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-9xl mx-auto w-full">
      
      {/* Header Row */}
      <div className="flex items-baseline justify-between mb-8 pb-3 border-b-2 border-[#004aad]/20">
        <h2 className="text-3xl sm:text-4xl font-black uppercase text-[#004aad] tracking-tight">
          Featured Products
        </h2>
        
        {/* Header Toggle */}
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-bold uppercase text-[#004aad] hover:text-[#fd4d03] underline underline-offset-4 transition-colors"
        >
          {showAll ? 'Show Less' : 'See All Products'}
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {visibleProducts.map((product) => (
          <Link key={product.id} href={product.href} className="group block h-full">
            <Card className="h-full border border-slate-200 rounded-none shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden bg-white">
              <CardContent className="p-0 flex flex-col h-full">
                
                {/* Product Image Container */}
                <div className="relative w-full aspect-square bg-[#f4f4f6] overflow-hidden border-b border-slate-100">
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-[#004aad]/10 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Product Title Box */}
                <div className="p-4 flex flex-col justify-between grow text-center">
                  {product.category && (
                    <span className="text-[0.65rem] font-extrabold uppercase tracking-widest text-[#fd4d03] mb-1 block">
                      {product.category}
                    </span>
                  )}
                  <h3 className="text-sm sm:text-base font-extrabold text-[#004aad] group-hover:text-[#fd4d03] transition-colors leading-snug">
                    {product.title}
                  </h3>
                </div>

              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Show More Button */}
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
              See All Products <ChevronDown className="w-5 h-5 text-[#fd4d03]" />
            </>
          )}
        </Button>
      </div>

    </section>
  )
}