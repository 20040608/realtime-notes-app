"use client";

export default function Topbar({ note }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          {note?.title || "Untitled"}
        </h2>
        <p className="text-xs text-slate-500">Realtime editing</p>
      </div>

      <div className="text-sm font-medium text-blue-500">● Live</div>
    </div>
  );
}