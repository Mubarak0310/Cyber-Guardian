import { useState } from "react";
import { Link } from "wouter";
import { 
  Shield, 
  ShieldAlert, 
  AlertOctagon, 
  Activity, 
  Server, 
  ChevronRight, 
  FileSearch, 
  ArrowLeft 
} from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

import type { ScanResult } from "@workspace/api-client-react";
import { useNetworkScan } from "@/hooks/use-scan";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import { Gauge } from "@/components/Gauge";
import { ScanButton } from "@/components/ScanButton";
import { CheckCard } from "@/components/CheckCard";
import { SecurityReport } from "@/components/SecurityReport";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [result, setResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showReport, setShowReport] = useState(false);
  
  const { mutateAsync: runScan } = useNetworkScan();
  const { toast } = useToast();

  const handleScan = async () => {
    setIsScanning(true);
    setResult(null);
    setShowReport(false);
    try {
      const [res] = await Promise.all([
        runScan(),
        new Promise((resolve) => setTimeout(resolve, 3200)),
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
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden selection:bg-primary/30 pb-32">
      {/* Cinematic Backgrounds */}
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none bg-radial-fade z-0" />
      <div className="fixed top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Navbar / Header */}
      <header className="w-full py-6 px-8 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-xl z-20 relative">
        <div className="flex items-center gap-6">
          <Link href="/">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer text-muted-foreground hover:text-white">
              <ArrowLeft className="w-5 h-5" />
            </button>
          </Link>
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)]">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl tracking-widest text-white">CYBER-GUARDIAN</h1>
              <p className="text-[10px] text-primary font-mono uppercase tracking-[0.2em]">Public Wi-Fi Analysis Engine</p>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-muted-foreground uppercase">
            <span className="w-2 h-2 rounded-full bg-safe animate-pulse shadow-[0_0_10px_hsl(var(--safe))]" />
            System Online
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center pt-24">
        {/* Hero & Gauge */}
        <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-4">
          <motion.div layout className="flex flex-col items-center">
            <Gauge score={result?.score} isScanning={isScanning} />
            <div className="mt-16 mb-8 flex flex-col items-center gap-6">
              <ScanButton onClick={handleScan} isScanning={isScanning} />
              
              {result && !isScanning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Button 
                    onClick={() => setShowReport(true)}
                    variant="outline" 
                    className="h-12 px-8 rounded-2xl border-primary/30 text-primary hover:bg-primary/10 animate-pulse transition-all cursor-pointer font-display font-bold uppercase tracking-widest text-[10px]"
                  >
                    <FileSearch className="mr-2 w-4 h-4" />
                    Open Advanced Report
                  </Button>
                </motion.div>
              )}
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
              transition={{ duration: 0.6, staggerChildren: 0.15 }}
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
                      "w-full rounded-[2.5rem] border p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8",
                      ui.bg, ui.border, ui.glow
                    )}
                  >
                    <div className="flex items-center gap-8">
                      <div className="p-6 bg-background/60 rounded-3xl backdrop-blur-md shadow-inner border border-white/5">
                        <Icon className={cn("w-14 h-14", ui.color)} />
                      </div>
                      <div>
                        <h2 className={cn("text-4xl md:text-5xl font-display font-black tracking-tighter mb-2 uppercase italic leading-none", ui.color)}>
                          {ui.text}
                        </h2>
                        <p className="text-xs font-mono tracking-widest text-muted-foreground uppercase opacity-70">
                          Deep-packet heuristic analysis complete
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block text-right border-l border-white/10 pl-10">
                      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Heuristic Node
                      </div>
                      <div className="text-xs font-mono text-white opacity-80 bg-white/5 px-4 py-2 rounded-lg">
                        G-GUARD-{Date.now().toString().slice(-4)}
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
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-display font-bold text-white flex items-center gap-3 uppercase tracking-widest">
                    <Server className="w-5 h-5 text-primary" />
                    Diagnostic Telemetry
                  </h3>
                  <div className="h-px flex-1 bg-white/5 mx-6" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {result.checks.map((check, i) => (
                    <CheckCard key={check.name} check={check} delay={0.4 + i * 0.15} />
                  ))}
                </div>
              </motion.div>

              {/* Quick Recommendations Preview */}
              {result.recommendations && result.recommendations.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-card/30 border border-white/5 rounded-[2.5rem] p-10 backdrop-blur-3xl shadow-2xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent" />
                  
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-display font-bold text-white flex items-center gap-3 uppercase tracking-widest">
                      <ShieldAlert className="w-5 h-5 text-primary" />
                      Actionable Directives
                    </h3>
                    <button 
                      onClick={() => setShowReport(true)}
                      className="text-[10px] font-mono text-primary uppercase tracking-widest hover:underline cursor-pointer"
                    >
                      View Mitigation Guide
                    </button>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.recommendations.slice(0, 4).map((rec, i) => (
                      <li key={i} className="flex items-start gap-4 bg-black/40 p-6 rounded-3xl border border-white/5 hover:border-primary/20 transition-all group/item">
                        <div className="p-1 rounded-full bg-primary/10 mt-0.5 group-hover/item:bg-primary/20 transition-colors">
                          <ChevronRight className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-muted-foreground text-sm font-medium leading-relaxed group-hover/item:text-foreground transition-colors">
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

      {/* Advanced Report Modal */}
      <SecurityReport 
        result={result} 
        isOpen={showReport} 
        onClose={() => setShowReport(false)} 
      />

      {/* Footer Tracker */}
      <footer className="fixed bottom-0 w-full p-4 text-center border-t border-white/5 bg-background/90 backdrop-blur-xl z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.2em]">
            {result?.scannedAt 
              ? `SEQUENCE COMPLETED: ${format(new Date(result.scannedAt), "MMM dd, HH:mm:ss")}`
              : "AWAITING DIRECTIVE"}
          </p>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-[10px] font-mono uppercase text-safe">
               <div className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse" />
               Datastream Active
             </div>
             <div className="h-4 w-px bg-white/10" />
             <p className="text-[10px] font-mono text-muted-foreground uppercase">v0.1.0-ALPHA</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
