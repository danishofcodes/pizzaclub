import Link from 'next/link'
import { FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa6'
import { SiThreads } from 'react-icons/si'
export default function Footer() {
  return (
    <footer className="bg-[#F5EDD8]">

      {/* ── Main Grid ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[180px_1fr_1fr_1fr_1px_260px] gap-8 items-start">

        {/* Logo */}
        <div>
          <p className="font-bebas text-6xl leading-none tracking-tight">
            <span className="text-[#C0392B]">T</span>
            <span className="text-[#27AE60]">M</span>
            <span className="text-[#27AE60]">G</span>
          </p>
        </div>

        {/* Locations */}
        <div>
          <h4 className="font-bebas text-black text-xl tracking-widest mb-4">Locations</h4>
          <ul className="flex flex-col gap-2">
            {["Hunter's Creek", "Downtown Orlando", "Narcoossee", "Oviedo", "Winter Park"].map((loc) => (
              <li key={loc}>
                <Link href="#" className="text-[#3a3a3a] text-sm hover:text-[#C0392B] transition-colors">
                  {loc}
                </Link>
              </li>
            ))}
            <li>
              <Link href="#" className="text-[#3a3a3a] text-sm font-semibold hover:text-[#C0392B] transition-colors">
                See All Locations
              </Link>
            </li>
          </ul>
        </div>

        {/* Order Now */}
        <div>
          <h4 className="font-bebas text-black text-xl tracking-widest mb-4">Order Now</h4>
          <ul className="flex flex-col gap-2">
            {[
              "Directly from us (Recommended)",
              "Uber Eats",
              "DoorDash",
              "GrubHub",
            ].map((item) => (
              <li key={item}>
                <Link href="#" className="text-[#3a3a3a] text-sm hover:text-[#C0392B] transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials + Blog */}
        <div>
          <h4 className="font-bebas text-black text-xl tracking-widest mb-4">Our Socials</h4>
          <div className="grid grid-cols-2 gap-3 w-fit mb-5">
            {[
            { icon: <FaInstagram size={16} />,  href: "#" },
{ icon: <FaFacebookF size={16} />,  href: "#" },
{ icon: <FaTiktok size={16} />,     href: "#" },
{ icon: <SiThreads size={16} />,    href: "#" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="w-10 h-10 rounded-full border-2 border-[#3a3a3a] flex items-center justify-center text-[#3a3a3a] hover:border-[#C0392B] hover:text-[#C0392B] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
          <Link href="/blog" className="font-bebas text-[#C0392B] text-3xl tracking-widest hover:opacity-80 transition-opacity">
            BLOG
          </Link>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-[#D4C9A8] self-stretch" />

        {/* Right — CTA panel */}
        <div className="flex flex-col gap-4">
          <p className="font-bebas text-black text-lg tracking-widest">
            Special Discounts, Points & More
          </p>
          <Link
            href="#"
            className="bg-[#27AE60] text-white font-bebas tracking-widest text-center py-4 px-6 text-lg hover:bg-[#219150] transition-colors"
          >
            Guey Rewards Program
          </Link>
          <Link
            href="#"
            className="bg-[#F1C40F] text-black font-bebas tracking-widest text-center py-4 px-6 text-lg hover:bg-[#d4ac0d] transition-colors"
          >
            Join The Familia
          </Link>
        </div>

      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-[#D4C9A8] px-6 md:px-12 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-[#888] text-xs">
          © 2026 – Tacos My Guey All Rights Reserved
        </p>
        <div className="flex items-center gap-6">
          {["Privacy Policy", "Cookies Privacy", "Terms and Conditions"].map((item) => (
            <Link key={item} href="#" className="text-[#888] text-xs hover:text-[#C0392B] transition-colors">
              {item}
            </Link>
          ))}
        </div>
      </div>

    </footer>
  )
}