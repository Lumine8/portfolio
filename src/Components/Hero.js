"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className='relative max-w-6xl mx-auto pt-32'>
      {/* Glow */}
      <div className='absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(circle,rgba(34,211,238,0.2),transparent_60%)] blur-3xl pointer-events-none' />

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className='text-5xl md:text-7xl font-semibold leading-[1.1] tracking-tight'
      >
        Building Intelligent Systems{" "}
        <span className='bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent'>
          & Secure Architectures
        </span>
      </motion.h1>

      {/* Accent */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "6rem" }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className='mt-6 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full'
      />

      {/* Name */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className='mt-4 text-gray-500'
      >
        Sankar Gopan
      </motion.p>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className='text-gray-400 mt-6 text-lg max-w-xl leading-relaxed'
      >
        I design adaptive AI systems — from{" "}
        <span className='text-white'>behavioral authentication (SecuADR)</span>{" "}
        to <span className='text-white'>multi-agent learning systems</span> and
        experimental cognitive architectures like ADRIJA.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className='mt-10 flex gap-4'
      >
        <a
          href='#projects'
          className='px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-medium hover:scale-105 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition duration-300'
        >
          View Work
        </a>

        <a
          href='https://github.com/Lumine8'
          target='_blank'
          className='px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:border-white hover:text-white hover:bg-white/5 transition duration-300'
        >
          GitHub
        </a>
      </motion.div>

      {/* Bottom note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className='mt-10 text-sm text-gray-500'
      >
        Focused on building adaptive, real-world AI systems.
      </motion.p>
    </section>
  );
}
