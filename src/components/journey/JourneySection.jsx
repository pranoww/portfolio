// "My journey", narrated by Simbha: a short intro and "right now" card beside his chat, which shows one step at a time
// so the whole section fits on one screen.
import JourneyChat from "@/components/journey/JourneyChat";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { journey } from "@/content/siteContent";

export default function JourneySection() {
  return (
    <section id="experience" className="border-t border-line py-6 md:py-12 lg:py-7">
      <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-4 px-5 sm:gap-8 sm:px-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:px-12">
        <RevealOnScroll>
          <h2 className="font-display text-[clamp(32px,4.2vw,56px)] font-semibold leading-[1.05] tracking-[-0.02em]">{journey.title}</h2>
          <p className="mt-4 hidden text-lg text-ink-2 sm:block md:text-[19px]">{journey.lead}</p>
          <div className="mt-8 hidden rounded-card bg-ink p-6 text-white lg:block">
            <p className="flex items-center gap-2.5 font-mono text-xs text-lime">
              <span aria-hidden="true" className="size-2 rounded-full bg-lime motion-safe:animate-[pulse-lime_2.4s_ease-out_infinite]" />
              {journey.now.label}
            </p>
            <p className="mt-3 font-display text-2xl font-semibold leading-tight">{journey.now.title}</p>
            <p className="mt-2 text-white/75">{journey.now.text}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <JourneyChat />
        </RevealOnScroll>
      </div>
    </section>
  );
}
