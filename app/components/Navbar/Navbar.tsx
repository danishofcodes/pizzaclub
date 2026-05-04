'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, ChevronDown } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-[#FFF] fixed top-0 left-0 right-0 z-50 border-b-2 border-black">

      <div className="flex items-center justify-between px-6 py-3">

        {/* LEFT — Nav Links (hidden on mobile, shown in burger) */}
        <ul className="hidden md:flex items-center gap-8">
          <li><Link href="/menu" className="nav-link text-xl uppercase tracking-widest text-black hover:text-[#ffb224]">Menu</Link></li>
          <li><Link href="/about-us" className="nav-link text-xl uppercase tracking-widest text-black hover:text-[#ffb224]">About Us</Link></li>
          <li><Link href="/franchise" className="nav-link text-xl uppercase tracking-widest text-black hover:text-[#ffb224]">Franchise</Link></li>
          <li><Link href="/contact" className="nav-link text-xl uppercase tracking-widest text-black hover:text-[#ffb224]">Contact</Link></li>
        </ul>

        {/* Burger — mobile only */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-black block" />
          <span className="w-6 h-0.5 bg-black block" />
          <span className="w-6 h-0.5 bg-black block" />
        </button>

        {/* CENTER — Logo (always centered on all screen sizes) */}
<div>
  <Link href="/">
    <div className="absolute top-[5px] lg:top-[25px] left-1/2 -translate-x-1/2 w-[70px] h-[70px]">
      <Image
        src="/piz.png"
        alt="Tacos My Guey"
        width={70}
        height={70}
        className="object-cover w-full h-full transition-transform duration-300 hover:rotate-30"
      />
    </div>
  </Link>
</div>

        {/* RIGHT — Location + Order Now (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-6">

          {/* Location Dropdown */}
       <div className="relative group">
  <button className="flex items-center gap-2 text-xl uppercase tracking-widest text-black hover:text-[#C0392B]">
    
    <MapPin size={20} />

    Locate Us

    <ChevronDown size={18} className="transition-transform group-hover:rotate-180" />
    
  </button>

  <ul className="absolute top-full right-0 pt-2  bg-[#FFF] border border-[#D4C9A8] shadow-md hidden group-hover:block w-44">
    <li><Link href="#" className="block px-4 py-2 text-xl text-black hover:bg-[#E8DFC0]">Hunter's Creek</Link></li>
    <li><Link href="#" className="block px-4 py-2 text-xl text-black hover:bg-[#E8DFC0]">Downtown Orlando</Link></li>
    <li><Link href="#" className="block px-4 py-2 text-xl text-black hover:bg-[#E8DFC0]">Narcoossee</Link></li>
  </ul>
</div>

          {/* Order Now */}

          <Link
            href="/order"
            className="bg-[#C0392B] text-white font-black text-xl uppercase tracking-widest px-3 py-2 hover:bg-[#A93226] transition-colors border-2 border-black rounded-[38px]"
          >
            Order Now
          </Link>

        </div>

      </div>

      {/* MOBILE DROPDOWN MENU */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5EDD8] border-t border-[#D4C9A8] px-6 py-4 flex flex-col gap-4">
          <Link href="/menu" className=" text-sm uppercase tracking-widest text-black">Menu</Link>
          <Link href="/about-us" className=" text-sm uppercase tracking-widest text-black">About Us</Link>
          <Link href="/franchise" className=" text-sm uppercase tracking-widest text-black">Franchise</Link>
          <Link href="/contact" className=" text-sm uppercase tracking-widest text-black">Contact</Link>
          <hr className="border-[#D4C9A8]" />
          <Link href="#" className=" text-sm uppercase tracking-widest text-black">Hunter's Creek</Link>
          <Link href="#" className=" text-sm uppercase tracking-widest text-black">Downtown Orlando</Link>
          <Link href="#" className=" text-sm uppercase tracking-widest text-black">Narcoossee</Link>
          <hr className="border-[#D4C9A8]" />
          <Link
            href="/order"
            className="bg-[#C0392B] text-white font-black text-sm uppercase tracking-widest px-6 py-3 text-center"
          >
            Order Now
          </Link>
        </div>
      )}

    </nav>
  )
}

export default Navbar