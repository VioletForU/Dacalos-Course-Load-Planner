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

// Light -> Moderate -> Heavy goes from lightest to darkest tone.
// Full class strings so Tailwind can detect them at build time.
const BADGE_STYLES: Record<Workload, string> = {
  Light: "bg-[#CAFFA6] text-[#204654] border-[#204654]",
  Moderate: "bg-[#A9E0F1] text-[#204654] border-[#204654]",
  Heavy: "bg-[#204654] text-[#F7F9E1] border-[#204654]",
};

const SELECTED_STYLES: Record<Workload, string> = {
  Light: "bg-[#CAFFA6] text-[#204654] border-[#204654] ring-2 ring-[#204654] font-bold",
  Moderate: "bg-[#A9E0F1] text-[#204654] border-[#204654] ring-2 ring-[#204654] font-bold",
  Heavy: "bg-[#204654] text-[#F7F9E1] border-[#204654] ring-2 ring-[#204654] ring-offset-1 font-bold",
};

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
    <article
      className={`flex min-w-0 flex-col gap-4 rounded-xl border-2 bg-[#F7F9E1] p-4 text-[#204654] shadow-sm sm:p-5 ${
        isEnrolled ? "border-[#204654]" : "border-[#204654]/30"
      }`}
    >
      {/* Course info */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-wide text-[#204654]">
            {code}
          </p>
          <h2 className="break-words text-lg font-bold text-[#204654] sm:text-xl">
            {title}
          </h2>
          <p className="text-sm text-[#204654]">
            {units} {units === 1 ? "unit" : "units"}
          </p>
        </div>

        {workload && (
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${BADGE_STYLES[workload]}`}
          >
            {workload} workload
          </span>
        )}
      </div>

      {/* Enrollment */}
      <button
        type="button"
        onClick={() => setIsEnrolled(!isEnrolled)}
        className={`w-full rounded-lg border-2 border-[#204654] px-4 py-3 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#204654] focus:ring-offset-2 ${
          isEnrolled
            ? "bg-[#CAFFA6] text-[#204654] hover:bg-[#b8f28f]"
            : "bg-[#204654] text-[#F7F9E1] hover:bg-[#2c5b6c]"
        }`}
      >
        {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>

      {/* Personal feature: course evaluation */}
      <div className="border-t border-[#204654]/30 pt-4">
        <h3 className="mb-2 text-sm font-semibold text-[#204654]">
          My Evaluation
        </h3>

        <div
          className="grid grid-cols-3 gap-2"
          role="group"
          aria-label="Workload rating"
        >
          {WORKLOADS.map((level) => (
            <button
              key={level}
              type="button"
              aria-pressed={workload === level}
              onClick={() => setWorkload(level)}
              className={`rounded-lg border px-2 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#204654] ${
                workload === level
                  ? SELECTED_STYLES[level]
                  : "border-[#204654]/60 bg-white text-[#204654] hover:bg-[#A9E0F1]/40"
              }`}
            >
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
            className="min-w-0 flex-1 rounded-lg border border-[#204654]/60 bg-white px-3 py-2 text-sm text-[#204654] placeholder-[#204654]/70 focus:border-[#204654] focus:outline-none focus:ring-2 focus:ring-[#204654]"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-[#204654] px-4 py-2 text-sm font-semibold text-[#F7F9E1] hover:bg-[#2c5b6c] focus:outline-none focus:ring-2 focus:ring-[#204654] focus:ring-offset-1 sm:flex-none"
            >
              Save Note
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={!hasEvaluation}
              className="flex-1 rounded-lg border border-[#204654] bg-transparent px-4 py-2 text-sm font-semibold text-[#204654] hover:bg-[#A9E0F1]/50 focus:outline-none focus:ring-2 focus:ring-[#204654] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              Clear
            </button>
          </div>
        </form>

        {savedNote && (
          <p className="mt-3 break-words rounded-lg bg-[#A9E0F1]/60 px-3 py-2 text-sm text-[#204654]">
            <span className="font-semibold">Note: </span>
            {savedNote}
          </p>
        )}
      </div>
    </article>
  );
}
