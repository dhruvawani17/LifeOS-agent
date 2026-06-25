import ReactMarkdown from "react-markdown";
import { Brain, User } from "lucide-react";
import { cn } from "../lib/utils";
import type { Message } from "../types";

export function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full px-4 md:px-8 py-6 relative",
        isUser ? "bg-[#0a0a0c]/40" : "bg-zinc-900/30 border-y border-zinc-800"
      )}
    >
      {!isUser && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(6,182,212,0.05),transparent_70%)] pointer-events-none"></div>
      )}
      <div className="flex w-full max-w-4xl mx-auto gap-4 md:gap-6 relative">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full",
            isUser ? "bg-zinc-800 text-zinc-300" : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
          )}
        >
          {isUser ? <User className="w-4 h-4 md:w-5 md:h-5" /> : <div className="w-2.5 h-2.5 bg-cyan-400 rounded-sm rotate-45"></div>}
        </div>
        <div className="flex-1 min-w-0 pt-1">
          <div className="flex items-center gap-2 mb-2">
            {isUser ? (
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Operator</span>
            ) : (
              <>
                <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-mono">SYSTEM LOG</span>
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Life OS Core</span>
              </>
            )}
          </div>
          {isUser ? (
            <div className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-[15px]">
              {message.content}
            </div>
          ) : (
            <div className="markdown-body">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
