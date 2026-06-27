import { Calendar, DoorOpen, Package, Users } from "lucide-react";
import Link from "next/link";

const adminStats = [
  { label: "Game events", value: "03", icon: Calendar },
  { label: "Items", value: "24", icon: Package },
  { label: "Characters", value: "06", icon: Users },
  { label: "Endings", value: "12", icon: DoorOpen },
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">
          CMS
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">
          Admin overview
        </h2>
        <p className="mt-2 max-w-2xl text-slate-500">
          Khu quan ly noi dung dong cho items, characters, events va endings.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {adminStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <stat.icon className="text-indigo-600" size={24} />
            <strong className="mt-4 block text-3xl text-slate-950">
              {stat.value}
            </strong>
            <span className="text-sm text-slate-500">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-950">Quick actions</h3>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/events"
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Manage events
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
