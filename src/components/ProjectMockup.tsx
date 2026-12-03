import type { Project } from '../data/portfolio';

export function ProjectMockup({ project }: { project: Project }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0c10] p-5 sm:p-6 select-none">
      <div className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-red-600/30 blur-2xl" />
      <div className="absolute left-6 top-10 h-32 w-32 rounded-full bg-sky-500/20 blur-2xl" />

      {/* Mini browser bar */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
        </div>
      </div>

      {/* Preview content */}
      <div className="relative mt-5 grid grid-cols-12 items-center gap-4">
        <div className="col-span-7 space-y-2.5">
          <span className="inline-block rounded bg-red-600/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-red-400">
            Featured Project · {project.index}
          </span>
          <h4 className="font-display text-2xl leading-[0.95] text-white sm:text-3xl">
            Frontend Web
            <br />
            <span className="text-red-500">Experience.</span>
          </h4>
          <p className="text-[10px] leading-relaxed text-zinc-400">
            Structured with HTML, styled with CSS, and brought to life with JavaScript.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[8px] font-semibold text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-5">
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-red-600/20 via-zinc-900 to-sky-500/20 p-3.5">
            <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">
              Core Stack
            </div>
            <div className="mt-2 space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between text-zinc-200">
                <span>HTML5</span>
                <span className="text-red-400">Structure</span>
              </div>
              <div className="flex items-center justify-between text-zinc-200">
                <span>CSS3</span>
                <span className="text-sky-400">Layout</span>
              </div>
              <div className="flex items-center justify-between text-zinc-200">
                <span>JavaScript</span>
                <span className="text-amber-400">Logic</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
