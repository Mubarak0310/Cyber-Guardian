import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, XOctagon, HelpCircle } from "lucide-react";
import type { ScanCheck } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

const statusConfig = {
  safe: { icon: ShieldCheck, color: "text-safe", bg: "bg-safe/10", border: "border-safe/20", glowHover: "hover:shadow-[0_0_30px_-5px_hsl(var(--safe)/0.2)]" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", glowHover: "hover:shadow-[0_0_30px_-5px_hsl(var(--warning)/0.2)]" },
  danger: { icon: XOctagon, color: "text-danger", bg: "bg-danger/10", border: "border-danger/20", glowHover: "hover:shadow-[0_0_30px_-5px_hsl(var(--danger)/0.2)]" },
  unknown: { icon: HelpCircle, color: "text-muted-foreground", bg: "bg-muted/10", border: "border-muted/20", glowHover: "hover:shadow-[0_0_30px_-5px_hsl(var(--muted)/0.2)]" }
};

interface CheckCardProps {
  check: ScanCheck;
  delay?: number;
}

export function CheckCard({ check, delay = 0 }: CheckCardProps) {
  // Ensure we safely map status, defaulting to unknown if API sends an unexpected string
  const config = statusConfig[check.status as keyof typeof statusConfig] || statusConfig.unknown;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-6 border",
        "bg-card/50 backdrop-blur-md",
        config.border,
        "transition-all duration-300",
        config.glowHover
      )}
    >
      {/* Top emphasis line */}
      <div className={cn("absolute top-0 left-0 w-full h-1", config.bg)} />
      
      <div className="flex items-start justify-between mb-5">
        <div className={cn("p-3 rounded-xl", config.bg, config.color)}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex flex-col items-end">
          <span className="text-3xl font-display font-bold">{check.score}</span>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">Score</span>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-foreground font-display mb-2">{check.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{check.detail}</p>
    </motion.div>
  );
}
