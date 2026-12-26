"use client";
import { businesses } from "../data/businesses";
import { useState } from "react";

export default function BusinessPicker() {
    const [selectedId, setSelectedId] = useState("");
    const selected = businesses.find((b) => b.id === selectedId);
    // TODO(human): let the caller type a message, send it to /api/chat, and show Ello's reply
    return (
        <div>
            {businesses.map((business) => (
                <button key = {business.id} onClick={() => setSelectedId(business.id)}>{business.name}</button>
            ))}
            {selected && <p>{selected.greeting}</p>}
        </div>
    );
} 

