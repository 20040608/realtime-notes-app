"use client";

export default function PresenceBar({ users = [] }) {
  return (
    <div className="flex gap-2 border-b border-slate-200 bg-slate-100 p-2">
      {users.map((u, i) => (
        <div
          key={i}
          className="rounded-full border bg-white px-3 py-1 text-xs text-slate-700"
        >
          {u.name || "User"}
        </div>
      ))}
    </div>
  );
}