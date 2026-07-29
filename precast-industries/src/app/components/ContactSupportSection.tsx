"use client"

import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Phone } from 'lucide-react'

export default function ContactSupportSection() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)

  const handleCountryChange = (value: string | null) => {
    setSelectedCountry(value || '')
    // Add logic or routing when a country is selected
  }

  return (
    <section className="bg-[#f4f4f6] py-16 px-4 sm:px-6 lg:px-8 w-full">
      <div className="max-w-9xl mx-auto flex flex-col items-center text-center">
        
        {/* Header Eyebrow */}
        <p className="text-[#004aad] text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-2">
          Need help with equipment, parts, or support?
        </p>

        {/* Main Heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#004aad] mb-12">
          Let's Talk
        </h2>

        {/* Content Layout */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 items-end justify-between text-left">
          
          {/* Find Your Sales Rep Dropdown Column */}
          <div className="flex flex-col space-y-3">
            <label 
              htmlFor="country-select"
              className="text-[#004aad] font-bold text-sm tracking-wide"
            >
              Find Your Sales Representative
            </label>
            <Select onValueChange={handleCountryChange} value={selectedCountry}>
              <SelectTrigger 
                id="country-select"
                className="w-full max-w-xs bg-transparent border-2 border-[#004aad] text-[#004aad] font-medium rounded-none focus:ring-[#fd4d03] h-12 text-sm"
              >
                <SelectValue placeholder="Select a Country" />
              </SelectTrigger>
              <SelectContent className="bg-white border-2 border-[#004aad] rounded-none shadow-lg">
                <SelectItem value="us" className="text-[#004aad] font-medium">United States</SelectItem>
                <SelectItem value="ca" className="text-[#004aad] font-medium">Canada</SelectItem>
                <SelectItem value="mx" className="text-[#004aad] font-medium">Mexico</SelectItem>
                <SelectItem value="international" className="text-[#004aad] font-medium">International / Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Direct Call & Info Column */}
          <div className="flex flex-col items-start md:items-center text-left md:text-center space-y-2">
            <a
              href="tel:19893544111"
              className="flex items-center gap-2 text-2xl sm:text-3xl font-black text-[#004aad] hover:text-[#fd4d03] transition-colors"
            >
              <Phone className="w-6 h-6 text-[#fd4d03] shrink-0" />
              +1.989.354.4111
            </a>
            <p className="text-[#004aad]/80 text-sm font-medium">
              Or find your sales representative contact information here.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}