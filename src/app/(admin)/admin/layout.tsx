import { LayoutDashboard, Calendar } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <h1 className="font-bold text-xl text-slate-800 tracking-tight">Admin Dashboard</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Overview</span>
          </Link>
          <Link
            href="/admin/events"
            className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Calendar size={20} />
            <span className="font-medium">Game Events</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-200">
          <Link href="/play" className="text-sm text-slate-500 hover:text-slate-800 flex items-center justify-center bg-slate-100 py-2 rounded-lg transition-colors">
            Back to Game
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50/50">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
