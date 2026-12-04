// "A bit about me": a light bento grid of small cards (no 3D), with the cat bed as the one playful card.
// Phones get a two-column mosaic (wide cards span both columns, small ones pair up) instead of one long stack.
import CatBedCard from "@/components/about/CatBedCard";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { about } from "@/content/siteContent";

function InfoCard({ card, className = "" }) {
  return (
    <div className={`flex h-full flex-col gap-1.5 rounded-card border border-line bg-surface p-4 sm:gap-2 sm:p-6 ${className}`}>
      <p className="font-mono text-xs text-blue">{card.label}</p>
      <h3 className="font-display text-[17px] font-semibold leading-tight sm:text-xl">{card.title}</h3>
      <p className="text-sm text-ink-2 sm:text-base">{card.text}</p>
    </div>
  );
}

export default function AboutSection() {
  const [jobCard, learningCard, weekendsCard] = about.cardList;

  return (
    <section id="about" className="border-t border-line py-16 md:py-[76px]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-7 lg:px-12">
        <SectionHeading title={about.title} lead={about.lead} />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          <RevealOnScroll className="col-span-2 lg:row-span-2">
            <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-card bg-blue p-6 text-white sm:p-9">
              <span aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full border border-white/20" />
              <span aria-hidden="true" className="absolute -right-4 -top-4 size-36 rounded-full border border-lime/40" />
              <p className="relative font-mono text-xs text-lime">{about.intro.label}</p>
              <h3 className="relative mt-3 font-display text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">{about.intro.title}</h3>
              <p className="relative mt-3 max-w-[46ch] text-white/85 sm:mt-4">{about.intro.text}</p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="col-span-2"><InfoCard card={jobCard} /></RevealOnScroll>
          <RevealOnScroll><InfoCard card={learningCard} /></RevealOnScroll>
          <RevealOnScroll><InfoCard card={weekendsCard} /></RevealOnScroll>
          <RevealOnScroll className="col-span-2">
            <div className="flex h-full flex-col gap-4 rounded-card bg-ink p-5 text-white sm:gap-5 sm:p-7">
              <p className="font-mono text-xs text-lime">{about.typicalDay.label}</p>
              <ol className="my-auto flex flex-wrap items-center gap-x-1.5 gap-y-2.5 lg:gap-x-2">
                {about.typicalDay.stepList.map((step, index) => (
                  <li key={`${step}-${index}`} className="flex items-center gap-1.5">
                    <span className="rounded-full border border-white/25 px-3 py-1 font-display text-base font-medium sm:text-lg lg:px-3 lg:py-1.5 lg:text-base xl:px-3.5 xl:text-lg">{step}</span>
                    {index < about.typicalDay.stepList.length - 1 && (
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 text-lime"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-auto border-t border-white/15 pt-4 text-sm text-white/70">{about.typicalDay.catNote}</p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-4 sm:gap-3 sm:p-6">
              <p className="font-mono text-xs text-blue">{about.languages.label}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 font-display text-[26px] font-semibold leading-tight sm:text-[28px] lg:my-auto lg:grid lg:gap-1 lg:py-2 lg:text-[32px]">
                {about.languages.nameList.map(name => <li key={name}>{name}</li>)}
              </ul>
              <p className="text-sm text-ink-2 sm:text-base">{about.languages.extra}</p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll className="col-span-2 lg:col-span-1"><CatBedCard /></RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
