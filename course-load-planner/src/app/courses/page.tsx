import CourseCard from "@/components/CourseCard";
import { body, display } from "@/lib/fonts";

// NOTE: This is a Server Component (no "use client" here).
interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
}

const courses: Course[] = [
  { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
  { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
  { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
  { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
];

export default function CoursesPage() {
  return (
    <main
      className={`${display.variable} ${body.variable} min-h-screen bg-[#A9E0F1] font-[family-name:var(--font-body)] text-[#204654]`}
    >
      <header className="border-b-8 border-[#CAFFA6] bg-[#204654] px-4 py-10 text-[#F7F9E1] sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight sm:text-6xl">
            Course Load Planner
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#A9E0F1] sm:text-lg">
            Choose the courses you will take this term, then rate how heavy each
            one feels.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
