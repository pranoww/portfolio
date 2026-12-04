// "Selected work": a bento grid on desktop (featured project across the top, the others side by side);
// below 1024px the same cards become a swipeable carousel
import FeaturedProjectCard from "@/components/work/FeaturedProjectCard";
import ProjectCard from "@/components/work/ProjectCard";
import WorkCarousel from "@/components/work/WorkCarousel";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { projectList, selectedWork } from "@/content/siteContent";

export default function SelectedWorkSection() {
  const slideList = projectList.map((project, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      key: project.slug,
      name: project.name,
      isFeatured: project.isFeatured,
      content: project.isFeatured ? <FeaturedProjectCard project={project} number={number} /> : <ProjectCard project={project} number={number} />,
    };
  });

  return (
    <section id="work" className="border-t border-line py-16 md:py-[76px]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-7 lg:px-12">
        <SectionHeading title={selectedWork.title} lead={selectedWork.lead} />
        <RevealOnScroll>
          <WorkCarousel slideList={slideList} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
