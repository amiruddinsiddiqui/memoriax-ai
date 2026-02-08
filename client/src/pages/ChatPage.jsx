import { MemoryVisualSection } from "../components/MemoryVisualSection.jsx";
import { ChatSection } from "../components/ChatSection.jsx";

export const ChatPage = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-slate-950 text-white">
            {/* Memory */}
            <div className="w-2/5 min-w-[420px] border-r border-slate-800 p-4">
                <MemoryVisualSection />
            </div>

            {/* Chat */}
            <div className="flex-1 p-4">
                <ChatSection />
            </div>
        </div>
    );
};

