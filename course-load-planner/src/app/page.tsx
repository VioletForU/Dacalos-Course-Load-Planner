import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#A9E0F1] px-4 text-center text-[#204654]">
      <h1 className="text-2xl font-bold sm:text-3xl">Course Load Planner</h1>
      <Link
        href="/courses"
        className="rounded-lg bg-[#204654] px-5 py-3 text-sm font-semibold text-[#F7F9E1] hover:bg-[#2c5b6c] focus:outline-none focus:ring-2 focus:ring-[#204654] focus:ring-offset-2"
      >
        View Courses
      </Link>
    </main>
  );
}
