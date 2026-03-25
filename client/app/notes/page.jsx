"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getToken, clearAuth } from "@/lib/auth";

export default function NotesPage() {
  const router = useRouter();

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const { data } = await api.get("/notes");
        const notes = Array.isArray(data) ? data : data?.data || [];

        if (cancelled) return;

        if (notes.length > 0) {
          router.replace(`/notes/${notes[0]._id}`);
          return;
        }

        const createRes = await api.post("/notes");
        const newNote = createRes.data?.data || createRes.data;

        if (!cancelled && newNote?._id) {
          router.replace(`/notes/${newNote._id}`);
        }
      } catch (err) {
        if (err.response?.status === 401) {
          clearAuth();
          router.replace("/login");
          return;
        }

        console.error("NOTES PAGE INIT ERROR:", err);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return null;
}