"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <header className='fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/5'>
      <div className='max-w-6xl mx-auto px-6 py-5 flex items-center justify-between'>
        {/* LOGO → HOME */}
        <Link
          href='/'
          className='text-white font-semibold text-lg tracking-wide'
        >
          Sankar
        </Link>

        {/* DESKTOP NAV */}
        <nav className='hidden md:flex items-center gap-8 text-sm text-gray-400'>
          {/* PROJECTS */}
          <Link
            href='/projects'
            className={`relative group transition ${
              isActive("/projects") ? "text-white" : "hover:text-white"
            }`}
          >
            Projects
            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-purple-400 transition-all ${
                isActive("/projects") ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </Link>

          {/* CONTACT (still anchor on home) */}
          <Link
            href='/contact'
            className='hover:text-white transition relative group'
          >
            Contact
            <span className='absolute left-0 -bottom-1 w-0 h-[2px] bg-purple-400 transition-all group-hover:w-full' />
          </Link>
        </nav>

        {/* CTA */}
        <div className='hidden md:block'>
          <Link
            href='/contact'
            className='px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium hover:opacity-90 transition'
          >
            Contact Me
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button className='md:hidden text-white' onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className='md:hidden bg-black/95 px-6 pb-6 pt-4 space-y-6'>
          <Link
            href='/projects'
            onClick={() => setOpen(false)}
            className='block text-lg text-gray-300 hover:text-white'
          >
            Projects
          </Link>

          <Link
            href='/#contact'
            onClick={() => setOpen(false)}
            className='block text-lg text-gray-300 hover:text-white'
          >
            Contact
          </Link>

          <Link
            href='/#contact'
            onClick={() => setOpen(false)}
            className='block mt-4 py-3 text-center rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white'
          >
            Contact Me
          </Link>
        </div>
      )}
    </header>
  );
}
