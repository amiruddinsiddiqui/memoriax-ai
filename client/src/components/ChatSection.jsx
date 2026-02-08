import { useState } from "react";
import axios from "axios";

export const ChatSection = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setIsLoading(true);

        try {
            const res = await axios.post(
                "http://localhost:3000/api/chat",
                { query: input },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("jwt")}`,
                    },
                }
            );

            setMessages((prev) => [
                ...prev,
                { role: "user", text: input },
                { role: "assistant", text: res.data.response },
            ]);

            setInput("");
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {messages.map((m, i) => (
                    <div
                        key={i}
                        className={`p-3 rounded max-w-xl ${
                            m.role === "user"
                                ? "bg-slate-700 self-end"
                                : "bg-slate-900 self-start"
                        }`}
                    >
                        {m.text}
                    </div>
                ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Memoriax..."
                    className="flex-1 rounded bg-slate-800 p-2 outline-none"
                />
                <button
                    disabled={isLoading}
                    className="px-4 py-2 rounded bg-slate-700"
                >
                    {isLoading ? "Thinking..." : "Send"}
                </button>
            </form>
        </div>
    );
};
