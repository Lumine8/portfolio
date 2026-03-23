"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className='min-h-screen bg-black text-white px-6 flex items-center justify-center'>
      <div className='max-w-xl w-full text-center'>
        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-4xl md:text-5xl font-semibold'
        >
          Let’s build something
          <span className='block bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent'>
            meaningful
          </span>
        </motion.h1>

        {/* DESC */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className='mt-6 text-gray-400'
        >
          Interested in AI systems, security, or building something ambitious?
          I’m always open to interesting conversations.
        </motion.p>

        {/* ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className='mt-10 flex flex-col gap-4'
        >
          <a
            href='mailto:sankargopan1@gmail.com'
            className='px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition'
          >
            Send Email
          </a>

          <a
            href='https://github.com/Lumine8'
            target='_blank'
            className='px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition'
          >
            GitHub
          </a>

          <a
            href='https://www.linkedin.com/in/sankar-gopan-5660a1141/'
            target='_blank'
            className='px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition'
          >
            LinkedIn
          </a>
        </motion.div>

        {/* SUBTLE FOOTER */}
        <p className='mt-10 text-xs text-gray-600'>
          India · Open to research / product roles
        </p>
      </div>
    </main>
  );
}
