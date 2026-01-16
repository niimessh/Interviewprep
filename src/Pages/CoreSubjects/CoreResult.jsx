import CoreHeader from "../../components/CoreHeader";


export default function CoreResult() {
  return (
    <div className="min-h-screen bg-gray-50">
      <CoreHeader title="Test Result" />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            Test Completed 🎉
          </h2>

          <p className="text-gray-700 mb-6">
            Your performance summary is shown below
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-100 p-4 rounded">
              <p className="text-sm text-gray-500">Score</p>
              <p className="text-xl font-semibold">7 / 10</p>
            </div>

            <div className="bg-gray-100 p-4 rounded">
              <p className="text-sm text-gray-500">Accuracy</p>
              <p className="text-xl font-semibold">70%</p>
            </div>
          </div>

          <button className="mt-8 bg-blue-600 text-white px-6 py-2 rounded">
            View Recommendations
          </button>
        </div>
      </main>
    </div>
  );
}
