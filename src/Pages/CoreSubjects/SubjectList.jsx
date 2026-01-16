
import { SubjectCard } from "../components/SubjectCard";
import { RecommendationsPanel } from "../components/RecommendationsPanel";
import { subjects, recommendations } from "../data/coreSubjectsData";
import CoreHeader from "../../components/CoreHeader";

export default function SubjectList() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <CoreHeader title="Core Subjects" />

      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Subject Cards */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Your Core Subjects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <RecommendationsPanel recommendations={recommendations} />
      </main>
    </div>
  );
}
