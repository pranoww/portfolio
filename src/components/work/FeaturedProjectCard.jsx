// The featured project: a full-width dark card with the story on the left and desktop + phone screenshots on the right
import Image from "next/image";

export default function FeaturedProjectCard({ project, number }) {
  return (
    <article aria-label={project.name} className="group flex h-full flex-col overflow-hidden rounded-card bg-ink text-white lg:grid lg:grid-cols-[5fr_7fr]">
      <div className="flex flex-1 flex-col gap-3 p-5 sm:gap-4 sm:p-9">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-white/60">{number}</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 font-semibold text-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
            {project.statusLabel}
          </span>
        </div>
        <h3 className="font-display text-[clamp(30px,4vw,48px)] font-semibold leading-none tracking-[-0.02em]">{project.name}</h3>
        <p className="font-medium leading-snug text-lime sm:text-lg">{project.tagline}</p>
        <p className="text-white/80">{project.summary}</p>
        <ul className="hidden gap-2 sm:grid">
          {project.highlightList.map(highlight => (
            <li key={highlight} className="flex items-start gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1.5 size-3.5 shrink-0 text-lime"><path d="M2.5 8.5 6 12l7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {highlight}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {project.stack.map(technology => (
            <span key={technology} className="rounded-full border border-white/20 px-2.5 py-1 font-mono text-xs text-white/80">{technology}</span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink transition duration-200 hover:bg-white active:scale-[.97]">
            Open the app
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-lime decoration-2 underline-offset-[5px] transition-colors hover:text-lime">
            Code on GitHub
          </a>
        </div>
      </div>
      <div className="order-first flex items-center bg-blue lg:order-none bg-[radial-gradient(rgba(255,255,255,.18)_1px,transparent_1px)] bg-size-[22px_22px] px-5 pt-6 pb-9 sm:px-12 sm:pt-10 sm:pb-12 lg:px-10 lg:py-14">
        <div className="relative w-full pr-[14%]">
          <Image
            src={project.image.src} width={project.image.width} height={project.image.height} alt={project.image.alt}
            sizes="(max-width: 768px) 90vw, 600px"
            className="h-auto w-full rounded-[12px] shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5"
          />
          <Image
            src={project.phoneImage.src} width={project.phoneImage.width} height={project.phoneImage.height} alt={project.phoneImage.alt}
            sizes="180px"
            className="absolute -bottom-6 right-0 h-auto w-[30%] max-w-[180px] rounded-[18px] border-4 border-ink shadow-[0_20px_40px_-12px_rgba(0,0,0,.6)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-3"
          />
        </div>
      </div>
    </article>
  );
}
