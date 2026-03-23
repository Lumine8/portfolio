import { projects } from "@/data/projects";
import ProjectHeroBlock from "./ProjectHeroBlock";

export default function Projects() {
  return (
    <section id='projects' className='mt-32'>
      <div className='max-w-6xl mx-auto px-6 space-y-16'>
        {projects.map((p) => (
          <ProjectHeroBlock key={p.slug} {...p} />
        ))}
      </div>
    </section>
  );
}
