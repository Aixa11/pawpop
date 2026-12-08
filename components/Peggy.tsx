"use client";

import { useEffect, useRef, useState } from "react";
import { loadProfile } from "@/lib/profile";
import { peggyReply, type ChatMsg } from "@/lib/peggy";

export function Peggy() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    {
      role: "peggy",
      text: "Soy Peggy. Armamos el camino: medidas, materiales, kit y Mercado Libre. ¿Dermatitis, talle o playa?",
    },
  ]);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: 9999, behavior: "smooth" });
  }, [msgs, open]);

  async function send() {
    const message = text.trim();
    if (!message) return;
    setText("");
    const profile = loadProfile();
    setMsgs((m) => [...m, { role: "user", text: message }]);
    try {
      const res = await fetch("/api/peggy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, profile }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "peggy", text: data.text }]);
    } catch {
      setMsgs((m) => [...m, { role: "peggy", text: peggyReply(message, profile) }]);
    }
  }

  return (
    <div className="peggy-dock">
      {open && (
        <div className="peggy-panel" role="dialog" aria-label="Chat con Peggy">
          <div style={{ padding: "10px 14px", background: "#493A67", color: "#F9F3E5", fontWeight: 800 }}>
            Peggy · guía del club
          </div>
          <div className="peggy-log" ref={log}>
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.role}`}>
                {m.text}
              </div>
            ))}
          </div>
          <form
            className="peggy-form"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="¿Un collar de goma con dermatitis?"
              aria-label="Mensaje para Peggy"
            />
            <button type="submit">OK</button>
          </form>
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button className="peggy-toggle" onClick={() => setOpen((v) => !v)}>
          {open ? "Cerrar Peggy" : "Chateá con Peggy"}
        </button>
      </div>
    </div>
  );
}
