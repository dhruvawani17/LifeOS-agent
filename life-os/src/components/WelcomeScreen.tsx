import { Activity, BookOpen, Briefcase, Target, Wallet } from "lucide-react";

const agents = [
  { name: "Learning", icon: BookOpen, color: "text-purple-400", bg: "bg-zinc-900/50 border-purple-500/30 hover:border-purple-500/60", badge: "ACTIVE", badgeColor: "bg-purple-500/20 text-purple-300" },
  { name: "Career", icon: Briefcase, color: "text-blue-400", bg: "bg-zinc-900/50 border-blue-500/30 hover:border-blue-500/60", badge: "IDLE", badgeColor: "bg-blue-500/10 text-blue-300/50" },
  { name: "Finance", icon: Wallet, color: "text-amber-400", bg: "bg-zinc-900/50 border-amber-500/30 hover:border-amber-500/60", badge: "SYNC", badgeColor: "bg-amber-500/20 text-amber-300" },
  { name: "Health", icon: Activity, color: "text-emerald-400", bg: "bg-zinc-900/50 border-emerald-500/30 hover:border-emerald-500/60", badge: "88%", badgeColor: "bg-emerald-500/20 text-emerald-300" },
  { name: "Goals", icon: Target, color: "text-rose-400", bg: "bg-zinc-900/50 border-rose-500/30 hover:border-rose-500/60", badge: "PEAK", badgeColor: "bg-rose-500/20 text-rose-300" },
];

export function WelcomeScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 w-full max-w-4xl mx-auto fade-in">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full"></div>
        <div className="relative w-20 h-20 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-full flex items-center justify-center border border-cyan-400/50 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
          <div className="w-6 h-6 bg-white rounded-sm rotate-45 animate-[spin_4s_linear_infinite]"></div>
        </div>
      </div>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-white mb-4 text-center">
        SYSTEM <span className="text-cyan-400">INITIALIZED</span>
      </h1>
      <p className="text-zinc-400 text-center max-w-lg mb-12 leading-relaxed text-sm">
        Life OS neural pathways connected. State your objectives and I will deploy specialized agents to construct your tactical roadmap.
      </p>

      <div className="w-full max-w-3xl">
        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-3 ml-2 text-center md:text-left">AVAILABLE AGENT MODULES</div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className={`flex flex-col p-4 rounded-xl border transition-all cursor-pointer group ${agent.bg}`}
            >
              <div className="flex items-center justify-between mb-3">
                <agent.icon className={`w-5 h-5 ${agent.color}`} />
                <div className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${agent.badgeColor}`}>
                  {agent.badge}
                </div>
              </div>
              <span className={`text-xs font-bold tracking-wider uppercase ${agent.color}`}>{agent.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
