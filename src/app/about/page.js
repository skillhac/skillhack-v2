"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AboutRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/journey");
  }, [router]);
  return (
    <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p>This page has moved to <a href="/journey" style={{ textDecoration: 'underline' }}>My Journey</a>.</p>
    </main>
  );
}
