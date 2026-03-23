"use client";
import { motion } from "framer-motion";

export default function ProjectPreview({ preview }) {
  if (preview.type === "secuadr") {
    return (
      <div className='relative h-64 flex items-center justify-center'>
        {/* Rings animation */}
        {[120, 180, 240].map((size, i) => (
          <motion.div
            key={i}
            className='absolute rounded-full border border-purple-500/20'
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}

        {/* Center */}
        <motion.div
          className='text-3xl z-10'
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ✋
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className='absolute bottom-0 w-56 bg-black/80 border border-white/10 rounded-xl backdrop-blur-md text-xs'
        >
          <div className='flex gap-2 px-3 py-2 border-b border-white/10'>
            <span className='w-2 h-2 bg-red-400 rounded-full' />
            <span className='w-2 h-2 bg-yellow-400 rounded-full' />
            <span className='w-2 h-2 bg-green-400 rounded-full' />
            <span className='ml-auto text-gray-500'>auth.log</span>
          </div>
          <div className='p-3 text-gray-400 space-y-1'>
            <div className='text-gray-500'>// anomaly score</div>
            <div>
              score: <span className='text-cyan-400'>0.03</span>
            </div>
            <div>
              status: <span className='text-green-400'>"verified"</span>
            </div>
            <div>
              method: <span className='text-purple-400'>"gesture"</span>
            </div>
            <div>
              risk: <span className='text-blue-400'>LOW</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (preview.type === "sudoku") {
    const grid = [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9],
    ];

    return (
      <div className='flex flex-col items-center gap-2'>
        <div className='grid grid-cols-9 gap-[2px] bg-white/10 p-2 rounded-md'>
          {grid.flat().map((val, i) => (
            <motion.div
              key={i}
              className='w-6 h-6 flex items-center justify-center text-xs bg-black/40'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.02 }}
            >
              {val || ""}
            </motion.div>
          ))}
        </div>
        <span className='text-xs text-gray-500'>Live match preview</span>
      </div>
    );
  }

  if (preview.type === "arbitrix") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className='w-full max-w-xs bg-black/80 border border-white/10 rounded-xl backdrop-blur-md text-xs'
      >
        <div className='flex gap-2 px-3 py-2 border-b border-white/10'>
          <span className='w-2 h-2 bg-red-400 rounded-full' />
          <span className='w-2 h-2 bg-yellow-400 rounded-full' />
          <span className='w-2 h-2 bg-green-400 rounded-full' />
          <span className='ml-auto text-gray-500'>agent.py</span>
        </div>

        <div className='p-3 space-y-1 text-gray-400'>
          <div className='text-gray-500'># Initialise RL agent</div>
          <div>
            <span className='text-purple-400'>agent</span> = PPOAgent(
          </div>
          <div className='ml-3'>
            gamma=<span className='text-cyan-400'>0.99</span>
          </div>
          <div className='ml-3'>
            adaptive=<span className='text-green-400'>True</span>
          </div>
          <div>)</div>

          <div className='mt-2 text-green-400'>status: "LIVE_PAPER"</div>
        </div>
      </motion.div>
    );
  }
  if (preview.type === "piec") {
    return (
      <div className='w-[300px] h-[300px] rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden'>
        {/* entropy pulse */}
        <div className='absolute w-40 h-40 rounded-full border border-purple-400 animate-ping opacity-20' />

        <div className='absolute w-24 h-24 rounded-full border border-blue-400 animate-pulse' />

        <span className='text-sm text-gray-400'>PIEC Flow</span>
      </div>
    );
  }

  return null;
}
