"use client";
import { businesses } from "../data/businesses";
import { useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function BusinessPicker() {
    const [selectedId, setSelectedId] = useState("");
    const [message, setMessage] = useState("");
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [loading, setLoading] = useState(false);
    const selected = businesses.find((b) => b.id === selectedId);

    async function send() {
        if (!message.trim() || loading) return; // ignore empty or double sends

        const newHistory: ChatMessage[] = [...history, { role: "user", content: message }];
        setHistory(newHistory);
        setMessage("");
        setLoading(true);

        let reply = "Sorry, something went wrong. Please try again.";
        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ history: newHistory, businessId: selectedId }),
            });
            const data = await response.json();
            reply = data.reply;
        } catch {
            // keep the apology above
        }
        setHistory([...newHistory, { role: "assistant", content: reply }]);
        setLoading(false);
    }

    return (
        <div>
            {businesses.map((business) => (
                <button key={business.id} disabled={loading} onClick={() => { setSelectedId(business.id); setHistory([]); }}>
                    {business.name}
                </button>
            ))}

            {selected && (
                <div>
                    <p>Ello: {selected.greeting}</p>
                    {history.map((m, index) => (
                        <p key={index}>{m.role === "user" ? "You" : "Ello"}: {m.content}</p>
                    ))}
                    {loading && <p>Ello is thinking...</p>}

                    <form onSubmit={(e) => { e.preventDefault(); send(); }}>
                        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type your message" />
                        <button type="submit" disabled={loading}>Send</button>
                    </form>
                </div>
            )}
        </div>
    );
}