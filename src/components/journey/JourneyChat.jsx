// Simbha's journey chat: one question and his answer at a time, so the whole story fits on one screen.
// Quick-reply buttons (like his real chat's suggested questions) pick a step; "Next question" walks through them in order.
// Nothing inside scrolls on its own (an inner scroll box swallowed the mouse wheel), so the box simply grows to fit each answer.
"use client";
import { useState } from "react";
import AskSimbhaButton from "@/components/journey/AskSimbhaButton";
import TagPill from "@/components/ui/TagPill";
import { journey } from "@/content/siteContent";

export function CatAvatar({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <circle cx="20" cy="20" r="20" className="fill-ink" />
      <path d="M10 15 12 6l7 6M30 15l-2-9-7 6" className="fill-fur-d" />
      <rect x="9" y="12" width="22" height="19" rx="7" className="fill-fur-d" />
      <rect x="13.5" y="18" width="3.5" height="4" rx="1" className="fill-ink" />
      <rect x="23" y="18" width="3.5" height="4" rx="1" className="fill-ink" />
      <rect x="18.5" y="24" width="3" height="2" rx="1" className="fill-[#ff6b5a]" />
    </svg>
  );
}

// Each new message fades in a little after the one before it
const appearClassName = "motion-safe:animate-[fade-slide-in_.3s_ease-out_both]";

function StepCard({ card, delay }) {
  const borderClassName = card.isCurrent ? "border-2 border-ink" : card.isNext ? "border-2 border-dashed border-blue/50" : "border border-line";
  return (
    <div style={{ animationDelay: `${delay}ms` }} className={`w-full max-w-[600px] rounded-[14px] bg-surface p-4 sm:p-5 lg:max-w-none ${borderClassName} ${appearClassName}`}>
      <p className={`flex items-center gap-2 font-mono text-xs ${card.isCurrent ? "font-semibold text-ink" : "text-blue"}`}>
        {card.isCurrent && <span aria-hidden="true" className="size-2 rounded-full bg-lime ring-2 ring-ink motion-safe:animate-[pulse-lime_2.4s_ease-out_infinite]" />}
        {card.label}
      </p>
      <h3 className="mt-1.5 font-display text-xl font-bold leading-tight sm:text-[22px]">{card.title}</h3>
      {card.place && <p className="mt-0.5 font-medium text-ink-2">{card.place}</p>}
      {card.text && <p className="mt-2 text-ink-2">{card.text}</p>}
      {card.pointList && (
        <ul className="mt-2.5 hidden list-disc space-y-1 pl-[18px] text-[15px] text-ink-2 sm:block [@media(max-height:800px)]:hidden">
          {card.pointList.map(point => <li key={point}>{point}</li>)}
        </ul>
      )}
      {card.tagList && (
        <div className="mt-3 flex flex-wrap gap-2">
          {card.tagList.map(tag => <TagPill key={tag}>{tag}</TagPill>)}
        </div>
      )}
    </div>
  );
}

export default function JourneyChat() {
  const { chat } = journey;
  const [stepIndex, setStepIndex] = useState(0);
  const step = chat.stepList[stepIndex];
  const isLastStep = stepIndex === chat.stepList.length - 1;

  return (
    <div className="flex flex-col overflow-hidden rounded-card bg-fur lg:min-h-[min(720px,calc(100dvh-var(--header-height)-72px))]">
      <div className="flex shrink-0 items-center gap-3 border-b border-fur-d px-4 py-3 sm:px-6">
        <CatAvatar className="size-10 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-extrabold leading-tight">{chat.title}</p>
          <p className="truncate text-sm text-ink-2">{chat.subtitle}</p>
        </div>
        <p className="shrink-0 font-mono text-xs text-ink-2" aria-hidden="true">{stepIndex + 1} / {chat.stepList.length}</p>
      </div>

      <div key={stepIndex} aria-live="polite" className="flex min-h-[min(400px,calc(100dvh-458px))] flex-1 flex-col gap-3 px-3 py-4 sm:px-6 sm:py-5">
        <p className={`max-w-[85%] self-end rounded-[14px_14px_4px_14px] bg-lime px-3.5 py-2.5 text-[15px] leading-snug sm:text-base ${appearClassName}`}>
          <span className="sr-only">Visitor: </span>{step.question}
        </p>
        {step.replyList.map((reply, index) => (
          <div key={reply} style={{ animationDelay: `${250 + index * 250}ms` }} className={`flex max-w-full items-start gap-2.5 self-start sm:max-w-[92%] ${appearClassName}`}>
            <CatAvatar className="mt-0.5 hidden size-7 shrink-0 sm:block" />
            <p className="rounded-[14px_14px_14px_4px] bg-white px-3.5 py-2.5 font-mono text-[13px] leading-relaxed sm:text-sm">
              <span className="sr-only">{chat.title}: </span>{reply}
            </p>
          </div>
        ))}
        <div className="sm:pl-[38px]">
          <StepCard card={step.card} delay={250 + step.replyList.length * 250} />
        </div>
      </div>

      <div className="shrink-0 bg-fur-d px-3 py-3.5 sm:px-6">
        <p className="sr-only">{chat.stepNavLabel}</p>
        <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {chat.stepList.map((chipStep, index) => (
            <button
              key={chipStep.chipLabel}
              type="button"
              aria-pressed={index === stepIndex}
              onClick={() => setStepIndex(index)}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition duration-150 active:scale-[.97] ${index === stepIndex ? "bg-ink text-white" : "border border-ink/25 text-ink hover:border-ink hover:bg-white/60"}`}
            >
              {chipStep.chipLabel}
            </button>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-3 sm:mt-3">
          <button
            type="button"
            onClick={() => setStepIndex(isLastStep ? 0 : stepIndex + 1)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold underline decoration-blue decoration-2 underline-offset-[5px] hover:text-blue"
          >
            {isLastStep ? chat.stepList[0].chipLabel : chat.nextLabel}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <AskSimbhaButton label={chat.askMoreLabel} />
        </div>
      </div>
    </div>
  );
}
