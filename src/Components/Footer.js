import Link from "next/link";

export default function Footer() {
  return (
    <footer className='relative mt-32 border-t border-white/5'>
      {/* subtle glow */}
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.08),transparent_60%)]' />

      <div className='relative max-w-6xl mx-auto px-6 py-16'>
        {/* TOP */}
        <div className='flex flex-col md:flex-row justify-between gap-10'>
          {/* LEFT */}
          <div>
            <h3 className='text-lg font-semibold text-white'>Sankar Gopan</h3>

            <p className='mt-3 text-sm text-gray-400 max-w-xs'>
              Building adaptive systems at the intersection of AI, security, and
              real-world uncertainty.
            </p>
          </div>

          {/* RIGHT */}
          <div className='flex flex-col gap-3 text-sm text-gray-400'>
            <Link href='/projects' className='hover:text-white transition'>
              Projects
            </Link>

            <Link href='/contact' className='hover:text-white transition'>
              Contact
            </Link>

            <a
              href='https://github.com/Lumine8'
              target='_blank'
              className='hover:text-white transition'
            >
              GitHub
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className='my-10 h-px bg-white/5' />

        {/* BOTTOM */}
        <div className='flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4'>
          <p>© {new Date().getFullYear()} Sankar Gopan</p>

          {/* subtle signature */}
          <p className='opacity-70 hover:opacity-100 transition'>
            designed for systems, not just screens
          </p>
        </div>
      </div>
    </footer>
  );
}
