import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.link}`}>
      <div
        className='
        group relative cursor-pointer
        bg-zinc-900/60 backdrop-blur-xl
        border border-white/5
        rounded-2xl p-6
        transition duration-300
        hover:border-cyan-400/30
        hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
        hover:-translate-y-1
      '
      >
        {/* Glow overlay */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.15),transparent_60%)] rounded-2xl' />

        {/* Content */}
        <div className='relative z-10'>
          <h3 className='text-xl font-semibold text-white'>{project.title}</h3>

          <p className='text-gray-400 mt-3 leading-relaxed'>
            {project.description}
          </p>

          {/* Footer */}
          <div className='mt-6 flex items-center justify-between'>
            <span className='text-sm text-gray-500'>View Project</span>

            <span className='text-gray-600 group-hover:text-cyan-400 transition'>
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
