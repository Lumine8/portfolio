import Navbar from "@/Components/Navbar";
import { projects } from "@/data/projects";
import ProjectHeroBlock from "@/Components/ProjectHeroBlock";

export default function ProjectsPage() {
  return (
    <main className='relative min-h-screen text-white bg-black'>
      {/* Background */}
      <div className='absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-zinc-900 to-black' />
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.1),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.1),transparent_40%)]' />

      <div className='relative z-10'>
        <div className='max-w-5xl mx-auto px-6'>
          <Navbar />

          {/* HERO */}
          <section className='pt-32 pb-16'>
            <p className='text-sm text-gray-500'>// Projects</p>

            <h1 className='mt-4 text-4xl md:text-6xl font-semibold leading-tight'>
              Systems I’ve built <br />
              <span className='bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent'>
                across AI, security, and interaction
              </span>
            </h1>

            <p className='mt-6 text-gray-400 max-w-2xl'>
              A collection of systems focused on intelligent behavior, adaptive
              security, and real-world usability.
            </p>
          </section>

          {/* PROJECTS */}
          <section className='space-y-20 pb-20'>
            {projects.map((p, i) => (
              <ProjectHeroBlock key={p.slug} {...p} index={i} />
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
