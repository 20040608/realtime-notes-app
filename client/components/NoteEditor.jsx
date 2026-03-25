"use client";

import { useEffect, useRef, useState } from "react";
import { getUser } from "@/lib/auth";
import { getRealtimeSocket } from "@/lib/realtimeSocket";

export default function NoteEditor({ note, onSave }) {
  const user = getUser();
  const socketRef = useRef(null);
  const saveTimeoutRef = useRef(null);
  const textareaRef = useRef(null);

  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [remoteUsers, setRemoteUsers] = useState([]);

  useEffect(() => {
    if (!note?._id) return;

    const socket = getRealtimeSocket();
    socketRef.current = socket;

    const handleReceiveUpdate = (payload) => {
      if (!payload || payload.noteId !== note._id) return;

      if (typeof payload.title === "string") {
        setTitle(payload.title);
      }

      if (typeof payload.content === "string") {
        setContent(payload.content);
      }
    };

    const handleCursorUpdate = ({ user, cursor }) => {
      if (!user) return;

      setRemoteUsers((prev) => {
        const filtered = prev.filter((item) => item.userId !== user.userId);
        return [
          ...filtered,
          {
            userId: user.userId,
            name: user.name || "User",
            position: cursor?.position || 0,
          },
        ];
      });
    };

    socket.on("note:receive-update", handleReceiveUpdate);
    socket.on("note:cursor-update", handleCursorUpdate);

    return () => {
      socket.off("note:receive-update", handleReceiveUpdate);
      socket.off("note:cursor-update", handleCursorUpdate);
      clearTimeout(saveTimeoutRef.current);
    };
  }, [note?._id]);

  const emitSave = (nextTitle, nextContent) => {
    if (!note?._id) return;

    const socket = socketRef.current || getRealtimeSocket();

    socket.emit("note:update", {
      noteId: note._id,
      title: nextTitle,
      content: nextContent,
    });

    if (typeof onSave === "function") {
      onSave(note._id, {
        title: nextTitle,
        content: nextContent,
      });
    }
  };

  const scheduleSave = (nextTitle, nextContent) => {
    clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(() => {
      emitSave(nextTitle, nextContent);
    }, 350);
  };

  const emitCursor = () => {
    if (!note?._id || !textareaRef.current) return;

    const socket = socketRef.current || getRealtimeSocket();

    socket.emit("note:cursor", {
      noteId: note._id,
      cursor: {
        position: textareaRef.current.selectionStart,
      },
    });
  };

  if (!note) {
    return (
      <section className="flex flex-1 items-center justify-center bg-white">
        <p className="text-slate-400">No note selected</p>
      </section>
    );
  }

  return (
    <section className="relative flex flex-1 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Editing as {user?.name || "User"}
          </p>

          <div className="flex gap-2">
            {remoteUsers.slice(0, 3).map((item) => (
              <span
                key={item.userId}
                className="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-600"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>

        <input
          value={title}
          onChange={(e) => {
            const nextTitle = e.target.value;
            setTitle(nextTitle);
            scheduleSave(nextTitle, content);
          }}
          placeholder="Untitled"
          className="mt-2 w-full bg-transparent text-3xl font-semibold text-slate-900 outline-none"
        />
      </div>

      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => {
          const nextContent = e.target.value;
          setContent(nextContent);
          scheduleSave(title, nextContent);
        }}
        onClick={emitCursor}
        onKeyUp={emitCursor}
        onSelect={emitCursor}
        placeholder="Start writing..."
        className="flex-1 resize-none bg-white px-6 py-5 text-base leading-7 text-slate-800 outline-none"
      />
    </section>
  );
}