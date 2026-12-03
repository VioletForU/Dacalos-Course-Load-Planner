import Link from "next/link";
import { body, display } from "@/lib/fonts";

export default function Home() {
  return (
    <main
      className={`${display.variable} ${body.variable} flex min-h-screen flex-col items-center justify-center gap-6 bg-[#204654] px-4 text-center font-[family-name:var(--font-body)] text-[#F7F9E1]`}
    >
      <h1 className="font-[family-name:var(--font-display)] text-5xl leading-tight sm:text-7xl">
        Course Load Planner
      </h1>
      <Link
        href="/courses"
        className="rounded-xl bg-[#CAFFA6] px-6 py-3 text-base font-semibold text-[#204654] hover:bg-[#b8f28f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F9E1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#204654]"
      >
        View courses
      </Link>
    </main>
  );
}
