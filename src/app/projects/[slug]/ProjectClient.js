"use client";

import { useState } from "react";
import ProjectPreview from "@/Components/ProjectPreview";
import FadeInSection from "@/Components/case-study/FadeInSection";
import Link from "next/link";

export default function ProjectClient({ project }) {
  const [activeStep, setActiveStep] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);

  return (
    <main className='min-h-screen bg-black text-white px-6'>
      <div className='max-w-4xl mx-auto pt-32'>
        {/* HERO */}
        <FadeInSection>
          <h1 className='text-5xl font-semibold leading-tight'>
            {project.title}
            <br />
            <span className='bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent'>
              {project.highlight}
            </span>
          </h1>

          <p className='mt-6 text-gray-400 max-w-2xl'>{project.description}</p>

          <div className='mt-6 flex gap-4'>
            <a
              href={project.github}
              target='_blank'
              className='px-5 py-2 border border-white/10 rounded-xl hover:bg-white/5 transition'
            >
              GitHub →
            </a>
            {project.paper && (
              <a
                href={project.paper}
                download
                className='px-5 py-2 border border-purple-400 text-purple-300 rounded-xl hover:bg-purple-500/10 transition'
              >
                Download Paper ↓
              </a>
            )}

            <Link
              href='/projects'
              className='px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl'
            >
              Back
            </Link>
          </div>
        </FadeInSection>

        {/* PREVIEW */}
        <FadeInSection delay={0.1}>
          <div className='mt-16 flex justify-center'>
            <ProjectPreview preview={project.preview} />
          </div>
        </FadeInSection>

        {/* PROBLEM */}
        <FadeInSection delay={0.2}>
          <section className='mt-24'>
            <h2 className='text-2xl font-semibold mb-4'>Problem</h2>
            <p className='text-gray-400 leading-relaxed'>{project.problem}</p>
          </section>
        </FadeInSection>

        {/* SOLUTION */}
        <FadeInSection delay={0.3}>
          <section className='mt-16'>
            <h2 className='text-2xl font-semibold mb-4'>Solution</h2>
            <p className='text-gray-400 leading-relaxed'>{project.solution}</p>
          </section>
        </FadeInSection>

        {/* 🔥 EXPANDABLE + ANIMATED ARCHITECTURE */}
        {project.architecture && (
          <FadeInSection delay={0.4}>
            <section className='mt-20'>
              <h2 className='text-2xl font-semibold mb-10'>
                System Architecture
              </h2>

              <div className='flex flex-col md:flex-row gap-10 items-start'>
                {project.architecture.map((step, i) => {
                  const isActive = activeStep === i;
                  const isExpanded = expandedStep === i;

                  return (
                    <div
                      key={i}
                      className='flex-1 relative'
                      onMouseEnter={() => setActiveStep(i)}
                      onMouseLeave={() => setActiveStep(null)}
                    >
                      {/* NODE */}
                      <div
                        onClick={() => setExpandedStep(isExpanded ? null : i)}
                        className={`p-5 rounded-xl border cursor-pointer transition
                          ${
                            isExpanded
                              ? "border-purple-500 bg-white/[0.06] shadow-[0_0_30px_rgba(168,85,247,0.3)]"
                              : isActive
                                ? "border-purple-400 bg-white/[0.05]"
                                : "border-white/10 bg-white/[0.03]"
                          }
                        `}
                      >
                        <p className='text-xs text-purple-400 mb-1'>
                          {step.tag}
                        </p>

                        <h4 className='font-semibold'>{step.title}</h4>

                        <p className='text-xs text-gray-400 mt-2'>
                          {step.desc}
                        </p>

                        <p className='text-xs text-purple-400 mt-3'>
                          {isExpanded ? "− collapse" : "+ expand"}
                        </p>
                      </div>

                      {/* EXPANDED CONTENT */}
                      {isExpanded && (
                        <div className='mt-4 p-4 rounded-xl border border-white/10 bg-white/[0.04] text-sm text-gray-300'>
                          {step.details || "More details coming soon."}
                        </div>
                      )}

                      {/* 🔥 FLOW LINE */}
                      {i !== project.architecture.length - 1 && (
                        <div className='hidden md:block absolute top-1/2 right-[-30px] w-[60px] h-[2px] overflow-hidden'>
                          <div className='absolute inset-0 bg-white/10' />
                          <div className='absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-500 animate-flow' />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </FadeInSection>
        )}

        {/* WHY */}
        {project.why && (
          <FadeInSection delay={0.45}>
            <section className='mt-20'>
              <h2 className='text-2xl font-semibold mb-4'>Why this matters</h2>
              <p className='text-gray-400 leading-relaxed'>{project.why}</p>
            </section>
          </FadeInSection>
        )}

        {/* FEATURES */}
        <FadeInSection delay={0.5}>
          <section className='mt-20'>
            <h2 className='text-2xl font-semibold mb-6'>Key Features</h2>

            <div className='grid md:grid-cols-2 gap-6'>
              {project.details.map((d) => (
                <div
                  key={d}
                  className='p-6 rounded-xl border border-white/10 bg-white/[0.03] hover:border-purple-400 transition'
                >
                  {d}
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* TIMELINE */}
        {project.timeline && (
          <FadeInSection delay={0.6}>
            <section className='mt-20'>
              <h2 className='text-2xl font-semibold mb-6'>Build Journey</h2>

              <div className='space-y-6'>
                {project.timeline.map((step, i) => (
                  <div key={i} className='border-l border-white/10 pl-4'>
                    <h4 className='font-semibold'>{step.title}</h4>
                    <p className='text-gray-400 text-sm'>{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </FadeInSection>
        )}

        {/* TECH */}
        <FadeInSection delay={0.7}>
          <section className='mt-20 pb-24'>
            <h2 className='text-2xl font-semibold mb-6'>Tech Stack</h2>

            <div className='flex flex-wrap gap-3'>
              {project.tech.map((t) => (
                <span
                  key={t}
                  className='px-4 py-2 rounded-lg border border-white/10 bg-white/[0.03]'
                >
                  {t}
                </span>
              ))}
            </div>
          </section>
        </FadeInSection>

        <section className='mt-32'>
          <h3 className='text-xl font-semibold mb-6 text-gray-300'>
            Related Systems
          </h3>

          <div className='flex flex-wrap gap-4'>
            <Link
              href='/projects/piec'
              className='px-4 py-2 border border-white/10 rounded-lg hover:border-purple-400'
            >
              PIEC
            </Link>

            <Link
              href='/projects/arbitrix'
              className='px-4 py-2 border border-white/10 rounded-lg hover:border-purple-400'
            >
              Arbitrix
            </Link>

            <Link
              href='/projects/secuadr'
              className='px-4 py-2 border border-white/10 rounded-lg hover:border-purple-400'
            >
              SecuADR
            </Link>
          </div>
        </section>

        {/* 🔥 EASTER EGG */}
        {project.slug === "secuadr" && (
          <FadeInSection delay={0.8}>
            <section className='mt-32 text-center opacity-50 hover:opacity-100 transition'>
              <p className='text-xs text-gray-600 mb-2'>hidden layer</p>

              <a
                href='https://sadrmindlabs.vercel.app/'
                target='_blank'
                className='text-sm text-purple-400 hover:underline'
              >
                Sadrmind Labs →
              </a>
            </section>
          </FadeInSection>
        )}
      </div>
    </main>
  );
}
