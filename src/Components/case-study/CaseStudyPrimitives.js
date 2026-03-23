"use client";

import { motion } from "framer-motion";
import Navbar from "../Navbar";

export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}) {
  return (
    <section className={`mt-24 ${className}`}>
      <div className='space-y-2'>
        {eyebrow ? <p className='text-sm text-gray-500'>{eyebrow}</p> : null}
        <h2 className='text-2xl font-semibold text-white'>{title}</h2>
        {subtitle ? (
          <p className='max-w-3xl text-lg text-gray-400'>{subtitle}</p>
        ) : null}
      </div>
      {children ? <div className='mt-8'>{children}</div> : null}
    </section>
  );
}

export function Card({ children, className = "" }) {
  return (
    <>
      <motion.article
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`rounded-2xl border border-gray-800 bg-zinc-900 transition duration-300 hover:border-gray-600 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] ${className}`}
      >
        {children}
      </motion.article>
    </>
  );
}

export function Badge({ children }) {
  return (
    <span className='inline-flex items-center rounded-full bg-zinc-800 px-3 py-1 text-sm text-gray-300'>
      {children}
    </span>
  );
}

export function StaggerGrid({ children, className = "" }) {
  return (
    <motion.div
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FlowStep({ label, detail, isLast }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className='relative rounded-2xl border border-gray-800 bg-zinc-900 p-6 transition duration-300 hover:border-gray-600 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]'
    >
      <h4 className='text-base font-semibold text-white'>{label}</h4>
      <p className='mt-2 text-sm text-gray-400'>{detail}</p>
      {!isLast && (
        <div className='absolute top-1/2 -right-5 hidden -translate-y-1/2 text-gray-600 xl:block'>
          →
        </div>
      )}
    </motion.div>
  );
}
