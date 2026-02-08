import { useEffect, useState } from "react";
import axios from "axios";

export function MemoryVisualSection() {
    const [facts, setFacts] = useState([]);

    useEffect(() => {
        const fetchFacts = async () => {
            try {
                const res = await axios.get("http://localhost:3000/api/facts", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("jwt")}`,
                    },
                });
                setFacts(res.data.response);
            } catch (err) {
                console.error(err);
            }
        };

        fetchFacts();
    }, []);

    // Generate pseudo positions for neurons
    const nodes = facts.map((fact, index) => ({
        ...fact,
        x: 50 + (index % 2) * 120 + Math.random() * 40,
        y: 60 + index * 70,
    }));

    return (
        <div className="relative h-full">
            <h2 className="text-lg font-semibold mb-4">Memory Network</h2>

            {facts.length === 0 && (
                <p className="text-slate-400 text-sm">No memories yet</p>
            )}
            <div className="relative h-full min-h-[600px]">
                <svg
                    viewBox="0 0 500 800"
                    className="w-full h-full"
                    preserveAspectRatio="xMinYMin meet"
                >
                {/* Connections */}
                    {nodes.map((node, i) =>
                        nodes.slice(i + 1).map((target, j) => (
                            <line
                                key={`${i}-${j}`}
                                x1={node.x}
                                y1={node.y}
                                x2={target.x}
                                y2={target.y}
                                stroke="rgba(148,163,184,0.15)"
                                strokeWidth="1"
                            />
                        ))
                    )}

                    {/* Neurons */}
                    {nodes.map((node) => (
                        <g key={node.factId}>
                            <circle
                                cx={node.x}
                                cy={node.y}
                                r="10"
                                fill="#0f172a"
                                stroke="#38bdf8"
                                strokeWidth="1.5"
                            />

                            <foreignObject
                                x={node.x + 14}
                                y={node.y - 10}
                                width="240"
                                height="60"
                            >
                                <div className="text-xs text-slate-200 leading-snug">
                                    {node.text}
                                </div>
                            </foreignObject>
                        </g>

                    ))}
                </svg>
            </div>

        </div>
    );
}
