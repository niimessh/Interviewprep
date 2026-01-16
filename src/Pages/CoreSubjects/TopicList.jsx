import { Header } from "../components/Header";

const topics = [
  "Introduction",
  "Core Concepts",
  "Advanced Topics",
  "Previous Year Questions",
  "Mock Test",
];

export default function TopicList() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="DBMS Topics" showBack />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h2 className="text-xl font-semibold mb-6">Topics</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-lg shadow hover:shadow-md cursor-pointer"
            >
              {topic}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
