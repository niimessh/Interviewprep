import { ArrowLeft, Brain } from "lucide-react";

export default function CoreHeader({ title = "Core Subjects", showBack = true }) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="hidden sm:block text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PrepAI
              </span>
            </div>

            <div className="h-8 w-px bg-gray-300 hidden sm:block" />
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {showBack && (
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </button>
            )}

            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              JS
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
