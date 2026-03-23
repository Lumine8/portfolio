export default function ProjectSection({
  tag,
  title,
  highlight,
  description,
  features,
  cta1,
  cta2,
  gradient,
  reverse = false,
  children,
}) {
  return (
    <section className='relative py-28 px-6'>
      {/* Glow Background */}
      <div className='absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.08),transparent_40%)]' />

      <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10'>
        {/* LEFT CONTENT */}
        <div className={reverse ? "md:order-2" : ""}>
          <p className='text-xs tracking-widest text-purple-400 mb-4'>
            // {tag}
          </p>

          <h2 className='text-4xl md:text-6xl font-semibold leading-tight text-white'>
            {title}
            <br />
            <span
              className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
            >
              {highlight}
            </span>
          </h2>

          <p className='text-gray-400 mt-6 max-w-xl leading-relaxed'>
            {description}
          </p>

          {/* Features */}
          <div className='flex flex-wrap gap-3 mt-6'>
            {features.map((f) => (
              <span
                key={f}
                className='px-4 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-gray-300 tracking-wide'
              >
                {f}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className='flex gap-4 mt-8'>
            <button className='px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition'>
              {cta1}
            </button>

            <button className='px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition'>
              {cta2}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className={reverse ? "md:order-1" : ""}>{children}</div>
      </div>
    </section>
  );
}
