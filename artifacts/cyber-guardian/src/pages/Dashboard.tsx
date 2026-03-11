import { useState } from "react";
import { Shield, ShieldAlert, AlertOctagon, Activity, Server, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

import type { ScanResult } from "@workspace/api-client-react";
import { useNetworkScan } from "@/hooks/use-scan";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { Gauge } from "@/components/Gauge";
import { ScanButton } from "@/components/ScanButton";
import { CheckCard } from "@/components/CheckCard";

export default function Dashboard() {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  
  const { mutateAsync: runScan } = useNetworkScan();
  const { toast } = useToast();

  const handleScan = async () => {
    setIsScanning(true);
    setResult(null);
    try {
      // Artificial delay is added for a premium theatrical scan effect
      // so the user experiences the radar animation properly.
      const [res] = await Promise.all([
        runScan(),
        new Promise((resolve) => setTimeout(resolve, 2800)),
      ]);
      setResult(res);
    } catch (error: any) {
      console.error("Scan sequence failed", error);
      toast({
        title: "Analysis Failure",
        description: error.message || "Failed to complete the security analysis sequence.",
        variant: "destructive",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const getClassificationUI = (classification: string) => {
    switch (classification) {
      case "safe":
        return { text: "NETWORK IS SAFE", color: "text-safe", bg: "bg-safe/10", border: "border-safe", icon: Shield, glow: "glow-safe" };
      case "moderate":
        return { text: "MODERATE RISK", color: "text-warning", bg: "bg-warning/10", border: "border-warning", icon: ShieldAlert, glow: "glow-warning" };
      case "high_risk":
        return { text: "CRITICAL RISK", color: "text-danger", bg: "bg-danger/10", border: "border-danger", icon: AlertOctagon, glow: "glow-danger" };
      default:
        return { text: "UNKNOWN STATUS", color: "text-muted", bg: "bg-muted/10", border: "border-muted", icon: Activity, glow: "" };
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-primary/30">
      {/* Cinematic Backgrounds */}
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none bg-radial-fade z-0" />
      <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Navbar / Header */}
      <header className="w-full py-6 px-8 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-xl z-20 relative">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)]">
            <Shield className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl tracking-widest text-white">CYBER-GUARDIAN</h1>
            <p className="text-[10px] text-primary font-mono uppercase tracking-[0.2em]">Public Wi-Fi Analysis Engine</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-muted-foreground uppercase">
            <span className="w-2 h-2 rounded-full bg-safe animate-pulse shadow-[0_0_10px_hsl(var(--safe))]" />
            System Online
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center pt-24 pb-32">
        {/* Hero & Gauge */}
        <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-4">
          <motion.div layout className="flex flex-col items-center">
            <Gauge score={result?.score} isScanning={isScanning} />
            <div className="mt-16 mb-8">
              <ScanButton onClick={handleScan} isScanning={isScanning} />
            </div>
          </motion.div>
        </div>

        {/* Dynamic Results Layout */}
        <AnimatePresence mode="wait">
          {result && !isScanning && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, staggerChildren: 0.2 }}
              className="w-full max-w-5xl mx-auto px-6 mt-4 flex flex-col gap-10"
            >
              {/* Classification Banner */}
              {(() => {
                const ui = getClassificationUI(result.classification);
                const Icon = ui.icon;
                return (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn(
                      "w-full rounded-3xl border p-8 flex flex-col md:flex-row items-center justify-between gap-6",
                      ui.bg, ui.border, ui.glow
                    )}
                  >
                    <div className="flex items-center gap-6">
                      <div className="p-5 bg-background/60 rounded-2xl backdrop-blur-md shadow-inner border border-white/5">
                        <Icon className={cn("w-12 h-12", ui.color)} />
                      </div>
                      <div>
                        <h2 className={cn("text-3xl md:text-4xl font-display font-bold tracking-tight mb-2 uppercase", ui.color)}>
                          {ui.text}
                        </h2>
                        <p className="text-sm font-mono tracking-widest text-muted-foreground uppercase">
                          Deep-packet heuristic analysis complete
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block text-right">
                      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-1">
                        Scan ID
                      </div>
                      <div className="text-sm font-mono text-white">
                        {Math.random().toString(36).substring(2, 10).toUpperCase()}-{Date.now().toString().slice(-4)}
                      </div>
                    </div>
                  </motion.div>
                );
              })()}

              {/* Diagnostic Checks Grid */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-3 uppercase tracking-widest">
                  <Server className="w-5 h-5 text-primary" />
                  Diagnostic Telemetry
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {result.checks.map((check, i) => (
                    <CheckCard key={check.name} check={check} delay={0.4 + i * 0.1} />
                  ))}
                </div>
              </motion.div>

              {/* Recommendations */}
              {result.recommendations && result.recommendations.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-card/40 border border-border rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
                  
                  <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-3 uppercase tracking-widest">
                    <ShieldAlert className="w-5 h-5 text-primary" />
                    Actionable Directives
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-4 bg-background/60 p-5 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group">
                        <div className="p-1 rounded-full bg-primary/10 mt-0.5 group-hover:bg-primary/20 transition-colors">
                          <ChevronRight className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-muted-foreground font-medium leading-relaxed group-hover:text-foreground transition-colors">
                          {rec}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Tracker */}
      <footer className="fixed bottom-0 w-full p-4 text-center border-t border-white/5 bg-background/80 backdrop-blur-md z-20">
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
          {result?.scannedAt 
            ? `Last sequence completed: ${format(new Date(result.scannedAt), "MMM dd, yyyy HH:mm:ss")}`
            : "Awaiting initial scan sequence directive"}
        </p>
      </footer>
    </div>
  );
}
