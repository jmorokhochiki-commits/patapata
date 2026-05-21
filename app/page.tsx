"use client";

import React, { useState, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import SolariBoard from "@/components/SolariBoard";

export default function Home() {
  const { data: session, status } = useSession();
  const [events, setEvents] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/calendar")
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            setError(data.error);
          } else {
            setEvents(data.events || []);
          }
        })
        .catch(() => setError("Failed to fetch events"));
    }
  }, [status]);

  if (!mounted) return null;

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>DEPARTURES</h1>
      
      {status === "loading" && <div style={{ marginBottom: "2rem" }}>Loading...</div>}
      
      {status === "unauthenticated" && (
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <button 
            onClick={() => signIn("google")}
            style={{
              padding: "12px 24px",
              fontSize: "1rem",
              backgroundColor: "#4285F4",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 4px 6px rgba(0,0,0,0.3)"
            }}
          >
            Sign in with Google
          </button>
          <p style={{ marginTop: "1rem", color: "#94a3b8", fontSize: "0.875rem" }}>
            Connect your Google Calendar to see today's events on the Solari board.
          </p>
        </div>
      )}

      {status === "authenticated" && (
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p style={{ color: "#94a3b8", marginBottom: "1rem" }}>
            Signed in as {session?.user?.email}
          </p>
          <button 
            onClick={() => signOut()}
            style={{
              padding: "8px 16px",
              fontSize: "0.875rem",
              backgroundColor: "transparent",
              color: "#94a3b8",
              border: "1px solid #475569",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Sign Out
          </button>
        </div>
      )}

      {(status === "authenticated" || events.length > 0) ? (
        <>
          <SolariBoard 
            events={
              events.length >= 5 
                ? events 
                : [
                    ...events, 
                    ...Array(5 - events.length).fill(null).map((_, i) => ({ 
                      id: `empty-${i}`, 
                      time: "     ", 
                      title: "               " 
                    }))
                  ]
            } 
          />
          {error && <div style={{ color: "#ef4444", marginTop: "1rem" }}>Error: {error}</div>}
        </>
      ) : null}
    </main>
  );
}
