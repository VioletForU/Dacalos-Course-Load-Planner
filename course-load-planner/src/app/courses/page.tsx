import CourseCard from "@/components/CourseCard";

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
    <main className="min-h-screen bg-[#A9E0F1] px-4 py-8 text-[#204654] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-[#204654] sm:text-3xl">
            Course Load Planner
          </h1>
          <p className="mt-1 text-sm text-[#204654] sm:text-base">
            CIT-U CPE courses: enroll, rate the workload, and jot a quick note.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </section>
      </div>
    </main>
  );
}
