"use client";
import { motion } from "framer-motion";

export default function ArchitectureFlow({ steps = [] }) {
  return (
    <div className='grid md:grid-cols-4 gap-6'>
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          viewport={{ once: true }}
          className='relative p-5 rounded-xl border border-white/10 bg-white/[0.03]'
        >
          <p className='text-sm text-purple-400 mb-1'>{step.tag}</p>
          <h4 className='font-semibold'>{step.title}</h4>
          <p className='text-xs text-gray-400 mt-2'>{step.desc}</p>

          {/* arrow */}
          {i !== steps.length - 1 && (
            <div className='hidden md:block absolute top-1/2 -right-4 text-gray-600'>
              →
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
