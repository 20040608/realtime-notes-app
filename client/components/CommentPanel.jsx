"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function CommentPanel({ noteId }) {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (!noteId) return;

    (async () => {
      try {
        const { data } = await api.get(`/notes/${noteId}/comments`);
        setComments(data || []);
      } catch {
        console.log("comment load error");
      }
    })();
  }, [noteId]);

  const sendComment = async () => {
    if (!input.trim()) return;

    const { data } = await api.post(`/notes/${noteId}/comments`, {
      content: input,
    });

    setComments((prev) => [data, ...prev]);
    setInput("");
  };

  return (
    <aside className="flex w-[320px] flex-col border-l border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-700">
        Comments
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {comments.map((c) => (
          <div
            key={c._id}
            className="rounded-xl border border-blue-100 bg-blue-50 p-3 shadow-sm"
          >
            <p className="text-xs font-medium text-blue-500">
              {c.user?.name || "User"}
            </p>
            <p className="mt-1 text-sm text-slate-800">{c.content}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 bg-white p-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Write..."
        />

        <button
          onClick={sendComment}
          className="mt-2 w-full rounded-lg bg-blue-500 py-2 text-white transition hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </aside>
  );
}