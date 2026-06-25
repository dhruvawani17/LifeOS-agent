import { useState, useRef, useEffect } from "react";
import { ChatInput } from "./components/ChatInput";
import { ChatBubble } from "./components/ChatBubble";
import { WelcomeScreen } from "./components/WelcomeScreen";
import type { Message, ChatState } from "./types";

export default function App() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [state.messages, state.isLoading]);

  const handleSendMessage = async (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, newMessage],
      isLoading: true,
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: state.messages,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "model",
        content: data.response,
        timestamp: Date.now(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, botMessage],
        isLoading: false,
      }));
    } catch (error) {
      console.error("Chat error:", error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        messages: [
          ...prev.messages,
          {
            id: (Date.now() + 1).toString(),
            role: "model",
            content: "I encountered an error connecting to the neural core. Please try again.",
            timestamp: Date.now(),
          },
        ],
      }));
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#050507] text-zinc-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 h-14 border-b border-zinc-800 flex items-center justify-between px-6 bg-[#0a0a0c]/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <div className="w-3 h-3 bg-white rounded-sm rotate-45 animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tighter text-white leading-none">LIFE<span className="text-cyan-400">OS</span></h1>
          </div>
          <div className="h-4 w-px bg-zinc-700 mx-2 hidden sm:block"></div>
          <span className="text-xs font-mono text-zinc-500 tracking-widest uppercase hidden sm:block">Core Kernel v4.2.0</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            <span className="text-xs font-mono text-emerald-500 uppercase tracking-wider hidden sm:block">Synapse Active</span>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto w-full relative scroll-smooth bg-[#050507]">
        {state.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
             <WelcomeScreen />
          </div>
        ) : (
          <div className="pb-12 pt-4">
            {state.messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}
            {state.isLoading && (
              <div className="flex w-full px-4 md:px-8 py-6 relative bg-zinc-900/30 border-y border-zinc-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(6,182,212,0.05),transparent_70%)] pointer-events-none"></div>
                <div className="flex w-full max-w-4xl mx-auto gap-4 md:gap-6 relative">
                  <div className="flex shrink-0 items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                    <div className="w-2.5 h-2.5 bg-cyan-400 rounded-sm rotate-45 animate-pulse"></div>
                  </div>
                  <div className="flex-1 min-w-0 pt-2 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-sm bg-cyan-500/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-1.5 h-1.5 rounded-sm bg-cyan-500/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-1.5 h-1.5 rounded-sm bg-cyan-500/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}
      </main>

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} isLoading={state.isLoading} />

      {/* Bottom Status Overlay */}
      <footer className="h-8 bg-cyan-500/10 border-t border-cyan-500/30 flex items-center justify-between px-6 shrink-0 z-20 hidden md:flex">
        <div className="flex items-center gap-4 text-[10px] font-mono">
          <div className="text-cyan-400">LATENCY: 4ms</div>
          <div className="text-zinc-500">THROUGHPUT: 1.2GB/s</div>
        </div>
        <div className="text-[10px] font-mono text-cyan-400">
          READY FOR OPERATOR COMMANDS // _
        </div>
      </footer>
    </div>
  );
}

