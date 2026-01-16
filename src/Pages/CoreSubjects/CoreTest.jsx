import CoreHeader from "../../components/CoreHeader";


export default function CoreTest() {
  return (
    <div className="min-h-screen bg-gray-50">
      <CoreHeader title="DBMS Test" showBack />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-lg font-semibold mb-4">Question 1 of 10</h2>

        <div className="bg-white p-6 rounded-lg shadow">
          <p className="font-medium mb-4">
            Which normal form removes partial dependency?
          </p>

          <div className="space-y-3">
            {["1NF", "2NF", "3NF", "BCNF"].map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-3 p-3 border rounded cursor-pointer"
              >
                <input type="radio" name="q1" />
                {opt}
              </label>
            ))}
          </div>

          <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded">
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
