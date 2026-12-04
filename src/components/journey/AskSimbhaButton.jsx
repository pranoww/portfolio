// Opens Simbha's real chat from the journey (the corner cat listens for "simbha:open-chat")
"use client";

export default function AskSimbhaButton({ label }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("simbha:open-chat"))}
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition duration-200 hover:bg-blue active:scale-[.97]"
    >
      {label}
      <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
    </button>
  );
}
