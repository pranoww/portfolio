// One project tile in the work grid: screenshot or chat preview on top, the story and a GitHub link below
import Image from "next/image";
import SkinCareChatPreview from "@/components/work/SkinCareChatPreview";
import TagPill from "@/components/ui/TagPill";
import TextLink from "@/components/ui/TextLink";

export default function ProjectCard({ project, number }) {
  return (
    <article aria-label={project.name} className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-200 hover:border-blue">
      <div className={`flex items-center justify-center overflow-hidden p-5 sm:p-7 lg:aspect-[16/11] ${project.image ? "bg-ink-2" : "bg-blue"}`}>
        {project.image ? (
          <Image
            src={project.image.src} width={project.image.width} height={project.image.height} alt={project.image.alt}
            sizes="(max-width: 1024px) 86vw, 560px"
            className="h-auto w-full rounded-[10px] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <SkinCareChatPreview chatPreview={project.chatPreview} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-7">
        <div className="flex items-center justify-between font-mono text-xs text-ink-2">
          <span>{number}</span>
          <span>{project.statusLabel}</span>
        </div>
        <h3 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.01em]">{project.name}</h3>
        <p className="font-medium text-blue">{project.tagline}</p>
        <p className="text-ink-2">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map(technology => <TagPill key={technology}>{technology}</TagPill>)}
        </div>
        <div className="mt-auto pt-3">
          <TextLink href={project.githubUrl}>Code on GitHub</TextLink>
        </div>
      </div>
    </article>
  );
}
