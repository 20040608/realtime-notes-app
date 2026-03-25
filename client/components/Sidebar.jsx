"use client";

export default function Sidebar({
  notes,
  activeId,
  onSelect,
  onCreate,
  onLogout,
}) {
  return (
    <aside className="flex w-[260px] flex-col border-r border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="border-b border-slate-200 p-5">
        <h1 className="text-xl font-bold text-blue-600">Notes</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notes.map((note) => (
          <div
            key={note._id}
            onClick={() => onSelect(note._id)}
            className={`mx-2 my-1 cursor-pointer rounded-lg px-4 py-3 transition ${
              activeId === note._id
                ? "bg-blue-100 text-blue-700"
                : "hover:bg-slate-100"
            }`}
          >
            {note.title || "Untitled"}
          </div>
        ))}
      </div>

      <div className="space-y-2 p-4">
        <button
          onClick={onCreate}
          className="w-full rounded-xl bg-blue-500 py-2 text-white transition hover:bg-blue-600"
        >
          + New Note
        </button>

        <button
          onClick={onLogout}
          className="w-full rounded-xl bg-slate-200 py-2 hover:bg-slate-300"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}