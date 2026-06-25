import { Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "../lib/utils";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="relative p-4 md:p-6 bg-[#0a0a0c]/90 backdrop-blur-md border-t border-zinc-800/60 shrink-0 z-10 w-full">
      <div className="relative flex items-end w-full max-w-3xl mx-auto rounded-2xl bg-zinc-900/50 border border-zinc-700/50 shadow-sm focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/20 transition-all duration-200">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Life OS..."
          className="w-full max-h-[200px] bg-transparent text-zinc-100 placeholder:text-zinc-500 px-4 py-3.5 focus:outline-none resize-none min-h-[52px]"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isLoading}
          className={cn(
            "p-2.5 m-1.5 rounded-xl flex shrink-0 items-center justify-center transition-all duration-200",
            input.trim() && !isLoading
              ? "bg-cyan-600 text-white hover:bg-cyan-500 shadow-md shadow-cyan-900/20"
              : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
          )}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <div className="text-center mt-3 text-[10px] uppercase tracking-widest text-zinc-500 font-bold font-mono">
        Life OS can make mistakes. Verify critical system outputs.
      </div>
    </div>
  );
}
