"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import ProjectPreview from "./ProjectPreview";

export default function ProjectHeroBlock({
  slug,
  title,
  highlight,
  description,
  badges = [],
  preview,
  index = 0,
}) {
  const isReversed = index % 2 !== 0;

  return (
    <Link href={`/projects/${slug}`} className='block group'>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className='relative rounded-2xl border border-white/10 bg-white/[0.03] p-10 overflow-hidden'
      >
        {/* Glow */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.12),transparent_70%)]' />

        <div
          className={`relative z-10 grid md:grid-cols-2 gap-12 items-center ${
            isReversed ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* TEXT */}
          <div>
            <h2 className='text-3xl md:text-4xl font-semibold leading-tight'>
              {title}
              <span className='block bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent'>
                {highlight}
              </span>
            </h2>

            <p className='text-gray-400 mt-4 max-w-md'>{description}</p>

            <div className='flex flex-wrap gap-2 mt-5'>
              {badges.map((b) => (
                <span
                  key={b}
                  className='px-3 py-1 text-xs rounded-full border border-white/10 bg-white/[0.04] text-gray-300'
                >
                  {b}
                </span>
              ))}
            </div>

            <div className='mt-6 text-sm text-purple-400 opacity-0 group-hover:opacity-100 transition'>
              View Case Study →
            </div>
          </div>

          {/* PREVIEW */}
          <div className='flex justify-center'>
            <div className='max-w-[300px] w-full'>
              <ProjectPreview preview={preview} />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
