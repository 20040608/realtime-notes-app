"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (getToken()) {
      router.replace("/notes");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return <main className="flex h-screen bg-slate-50 text-slate-900"></main>;
}