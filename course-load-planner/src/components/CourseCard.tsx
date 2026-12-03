"use client";

import { useState } from "react";
import type { FormEvent } from "react";

/*
  Palette
  Spring Meadow #CAFFA6 | Teal Waters #204654
  Glacial Sky   #A9E0F1 | Morning Mist #F7F9E1
*/

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

type Workload = "Light" | "Moderate" | "Heavy";

const WORKLOADS: Workload[] = ["Light", "Moderate", "Heavy"];

// How many of the three bars are filled for each rating.
const LEVEL: Record<Workload, number> = { Light: 1, Moderate: 2, Heavy: 3 };

// Light -> Moderate -> Heavy goes from lightest to darkest tone.
// Full class strings so Tailwind can detect them at build time.
const BADGE_STYLES: Record<Workload, string> = {
  Light: "bg-[#CAFFA6] text-[#204654] border-[#204654]",
  Moderate: "bg-[#A9E0F1] text-[#204654] border-[#204654]",
  Heavy: "bg-[#204654] text-[#F7F9E1] border-[#204654]",
};

const SELECTED_STYLES: Record<Workload, string> = {
  Light: "bg-[#CAFFA6] text-[#204654]",
  Moderate: "bg-[#A9E0F1] text-[#204654]",
  Heavy: "bg-[#204654] text-[#F7F9E1]",
};

// Three bars that fill up with the workload. Uses currentColor, so it
// matches whatever text color its parent has.
function LoadBars({ level, className = "" }: { level: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-end gap-0.5 ${className}`}
    >
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`w-1 rounded-sm bg-current ${
            n === 1 ? "h-1.5" : n === 2 ? "h-2.5" : "h-3.5"
          } ${n <= level ? "opacity-100" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [workload, setWorkload] = useState<Workload | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [savedNote, setSavedNote] = useState("");

  const handleSaveNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    setSavedNote(trimmed);
    setNoteInput(trimmed);
  };

  const handleClear = () => {
    setWorkload(null);
    setNoteInput("");
    setSavedNote("");
  };

  const hasEvaluation = workload !== null || savedNote !== "" || noteInput !== "";

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border-2 border-[#204654] bg-[#F7F9E1] p-5 text-[#204654] shadow-[5px_5px_0_0_#204654] sm:p-6">
      {/* Course info: units sign on the left, like a route number */}
      <div className="flex items-start gap-4">
        <div
          className={`flex h-[4.5rem] w-[4.5rem] shrink-0 flex-col items-center justify-center rounded-xl border-2 border-[#204654] transition-colors ${
            isEnrolled
              ? "bg-[#CAFFA6] text-[#204654]"
              : "bg-[#204654] text-[#F7F9E1]"
          }`}
        >
          <span className="font-[family-name:var(--font-display)] text-4xl leading-none">
            {units}
          </span>
          <span className="mt-1 text-xs font-semibold leading-none">
            {units === 1 ? "unit" : "units"}
          </span>
        </div>

        <div className="min-w-0">
          <span className="inline-block rounded-md bg-[#A9E0F1] px-2 py-0.5 text-xs font-bold tracking-wide">
            {code}
          </span>
          <h2 className="mt-1 break-words font-[family-name:var(--font-display)] text-2xl leading-tight sm:text-3xl">
            {title}
          </h2>
        </div>
      </div>

      {/* Enrollment */}
      <button
        type="button"
        onClick={() => setIsEnrolled(!isEnrolled)}
        className={`flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#204654] px-4 py-3 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#204654] focus-visible:ring-offset-2 ${
          isEnrolled
            ? "bg-[#CAFFA6] text-[#204654] hover:bg-[#b8f28f]"
            : "bg-[#204654] text-[#F7F9E1] hover:bg-[#2c5b6c]"
        }`}
      >
        {isEnrolled && (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-5 w-5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 10.5l4 4 8-9" />
          </svg>
        )}
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>

      {/* Personal feature: course evaluation */}
      <div className="border-t-2 border-dashed border-[#204654]/40 pt-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold">My Evaluation</h3>
          {workload ? (
            <span
              className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-xs font-bold ${BADGE_STYLES[workload]}`}
            >
              <LoadBars level={LEVEL[workload]} />
              {workload} workload
            </span>
          ) : (
            <span className="rounded-full border-2 border-dashed border-[#204654]/50 px-3 py-1 text-xs font-semibold">
              Not rated yet
            </span>
          )}
        </div>

        <div
          className="grid grid-cols-3 overflow-hidden rounded-xl border-2 border-[#204654] bg-white"
          role="group"
          aria-label="Workload rating"
        >
          {WORKLOADS.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={workload === level}
              onClick={() => setWorkload(level)}
              className={`flex items-center justify-center gap-2 border-l-2 border-[#204654] px-1 py-2.5 text-sm font-semibold transition-colors first:border-l-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#204654] ${
                workload === level
                  ? SELECTED_STYLES[level]
                  : "bg-white text-[#204654] hover:bg-[#A9E0F1]/40"
              }`}
            >
              <LoadBars
                level={LEVEL[level]}
                className="hidden min-[420px]:inline-flex"
              />
              {level}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSaveNote}
          className="mt-3 flex flex-col gap-2 sm:flex-row"
        >
          <input
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            maxLength={120}
            placeholder="Short note (e.g. many projects)"
            aria-label={`Evaluation note for ${code}`}
            className="min-w-0 flex-1 rounded-xl border-2 border-[#204654] bg-white px-3 py-2 text-sm text-[#204654] placeholder-[#204654]/70 focus:outline-none focus:ring-2 focus:ring-[#204654] focus:ring-offset-1"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-xl border-2 border-[#204654] bg-[#204654] px-4 py-2 text-sm font-semibold text-[#F7F9E1] transition-colors hover:bg-[#2c5b6c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#204654] focus-visible:ring-offset-2 sm:flex-none"
            >
              Save Note
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={!hasEvaluation}
              className="flex-1 rounded-xl border-2 border-[#204654] bg-transparent px-4 py-2 text-sm font-semibold text-[#204654] transition-colors hover:bg-[#A9E0F1]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#204654] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              Clear
            </button>
          </div>
        </form>

        {savedNote && (
          <p className="mt-3 break-words rounded-r-xl border-l-4 border-[#204654] bg-[#A9E0F1]/50 px-3 py-2 text-sm">
            <span className="font-bold">Note: </span>
            {savedNote}
          </p>
        )}
      </div>
    </article>
  );
}
