export const revalidate = 30;

interface Student {
  id: number;
  name: string;
  grade: string;
}

async function getStudents(): Promise<Student[]> {
  // Mock data - in real app, fetch from API
  return [
    { id: 1, name: "Alice Johnson", grade: "A" },
    { id: 2, name: "Bob Smith", grade: "B+" },
    { id: 3, name: "Charlie Brown", grade: "A-" },
  ];
}

export default async function StudentsISRPage() {
  const students = await getStudents();
  const lastUpdatedAt = new Date().toISOString();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-black rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-4">
          Students ISR Page
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          This page automatically regenerates every 30 seconds.
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-6">
          Last updated: {lastUpdatedAt}
        </p>
        <div className="space-y-4">
          {students.map((student) => (
            <div
              key={student.id}
              className="border border-zinc-200 dark:border-zinc-700 rounded-lg p-4"
            >
              <h2 className="text-xl font-semibold text-black dark:text-zinc-50">
                {student.name}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">
                Grade: {student.grade}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
