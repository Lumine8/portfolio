"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const nodes = [
  { id: "piec", label: "PIEC", x: 50, y: 10, link: "/projects/piec" },
  { id: "rlfs", label: "RLFS", x: 20, y: 45 },
  { id: "sadr", label: "S-ADR", x: 80, y: 45 },
  { id: "secuadr", label: "SecuADR", x: 20, y: 85, link: "/projects/secuadr" },
  {
    id: "arbitrix",
    label: "Arbitrix",
    x: 80,
    y: 85,
    link: "/projects/arbitrix",
  },
];

export default function SystemMap() {
  return (
    <section className='mt-32 w-full px-6'>
      {/* HEADER */}
      <div className='max-w-5xl mx-auto text-center'>
        <p className='text-sm text-gray-500'>// System Overview</p>

        <h2 className='mt-4 text-3xl md:text-4xl font-semibold'>
          A unified system for
          <span className='block text-white'>trust under uncertainty</span>
        </h2>
      </div>

      {/* SYSTEM CANVAS */}
      <div className='relative mt-24 h-[520px] w-full max-w-6xl mx-auto'>
        {/* CONNECTION LINES */}
        <svg className='absolute inset-0 w-full h-full'>
          <line
            x1='50%'
            y1='12%'
            x2='20%'
            y2='45%'
            stroke='rgba(255,255,255,0.12)'
          />
          <line
            x1='50%'
            y1='12%'
            x2='80%'
            y2='45%'
            stroke='rgba(255,255,255,0.12)'
          />
          <line
            x1='20%'
            y1='45%'
            x2='20%'
            y2='85%'
            stroke='rgba(255,255,255,0.12)'
          />
          <line
            x1='80%'
            y1='45%'
            x2='80%'
            y2='85%'
            stroke='rgba(255,255,255,0.12)'
          />
        </svg>

        {/* NODES */}
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className='absolute'
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {node.link ? (
              <Link href={node.link}>
                <div className='px-6 py-3 rounded-lg border border-white/10 bg-black hover:border-white/30 transition cursor-pointer text-sm tracking-wide'>
                  {node.label}
                </div>
              </Link>
            ) : (
              <div className='px-6 py-3 rounded-lg border border-white/10 bg-black text-sm tracking-wide'>
                {node.label}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
