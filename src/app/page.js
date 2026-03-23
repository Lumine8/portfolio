import Hero from "@/Components/Hero";
import Projects from "@/Components/Projects";
import SystemMap from "@/Components/SystemMap";

export default function Home() {
  return (
    <main className='relative min-h-screen text-white bg-black overflow-hidden'>
      {/* Base gradient */}
      <div className='absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black' />

      {/* Glow */}
      <div className='absolute inset-0 animate-[gradientShift_12s_ease-in-out_infinite] bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.2),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.2),transparent_40%)]' />

      {/* Noise */}
      <div className='absolute inset-0 noise pointer-events-none' />

      {/* Content */}
      <div className='relative z-10 px-6'>
        <Hero />
        <SystemMap />
        <Projects />
      </div>
    </main>
  );
}
