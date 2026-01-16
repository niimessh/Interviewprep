import { Bell, Search, User } from "lucide-react";

export default function Header() {
  const user = {
    name: "Student",
    notifications: 1,
  };

  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
          AI
        </div>
        <span className="font-semibold text-lg">PrepMaster</span>
      </div>

      <div className="flex-1 mx-8 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            placeholder="Search for topics, modules, or questions..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border bg-slate-50"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Bell className="w-6 h-6 text-slate-600" />
          {user.notifications > 0 && (
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </div>

        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      </div>
    </header>
  );
}
