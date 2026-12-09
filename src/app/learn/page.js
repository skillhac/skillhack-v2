"use client";

import { useEffect } from "react";

export default function LearnRedirect() {
  useEffect(() => { window.location.replace("/skydive/"); }, []);
  return (
    <main style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <meta httpEquiv="refresh" content="0; url=/skydive/" />
      <p>This page has moved. <a href="/skydive/" style={{ textDecoration: "underline" }}>Continue</a>.</p>
    </main>
  );
}
