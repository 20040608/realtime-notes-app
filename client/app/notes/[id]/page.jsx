"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { api } from "@/lib/api";
import { getToken, clearAuth } from "@/lib/auth";
import { getRealtimeSocket } from "@/lib/realtimeSocket";

import Sidebar from "@/components/Sidebar";
import NoteEditor from "@/components/NoteEditor";
import CommentPanel from "@/components/CommentPanel";
import PresenceBar from "@/components/PresenceBar";
import Topbar from "@/components/Topbar";

export default function NotePage() {
  const router = useRouter();
  const params = useParams();
  const noteId = params?.id;

  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    (async () => {
      try {
        const { data } = await api.get("/notes");
        setNotes(data || []);
      } catch (err) {
        if (err.response?.status === 401) {
          clearAuth();
          router.replace("/login");
        }
      }
    })();
  }, [router]);

  useEffect(() => {
    if (!noteId) return;

    (async () => {
      try {
        const { data } = await api.get(`/notes/${noteId}`);
        setActiveNote(data);
      } catch (err) {
        console.log("note load error");
      }
    })();
  }, [noteId]);

  useEffect(() => {
    if (!noteId) return;

    const socket = getRealtimeSocket();

    const handlePresence = ({ activeUsers }) => {
      setOnlineUsers(activeUsers || []);
    };

    socket.emit("note:join", noteId);
    socket.on("note:presence", handlePresence);

    return () => {
      socket.emit("note:leave", noteId);
      socket.off("note:presence", handlePresence);
    };
  }, [noteId]);

  const createNote = async () => {
    const { data } = await api.post("/notes");
    router.push(`/notes/${data._id}`);
  };

  const saveNote = async (id, payload) => {
    const { data } = await api.put(`/notes/${id}`, payload);
    setActiveNote(data);
  };

  const logout = () => {
    clearAuth();
    router.replace("/login");
  };

  if (!noteId) return null;

  return (
    <main className="flex h-screen bg-slate-50 text-slate-900">
      <Sidebar
        notes={notes}
        activeId={noteId}
        onSelect={(id) => router.push(`/notes/${id}`)}
        onCreate={createNote}
        onLogout={logout}
      />

      <div className="flex flex-1 flex-col">
        <Topbar note={activeNote} />
        <PresenceBar users={onlineUsers} />

        <div className="flex flex-1">
          <NoteEditor note={activeNote} onSave={saveNote} />
          <CommentPanel noteId={noteId} />
        </div>
      </div>
    </main>
  );
}