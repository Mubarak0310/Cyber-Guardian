import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  FileText, 
  Info, 
  ChevronRight, 
  Download, 
  AlertTriangle,
  Zap,
  Lock,
  Globe,
  Database
} from "lucide-react";
import type { ScanResult } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface SecurityReportProps {
  result: ScanResult | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SecurityReport({ result, isOpen, onClose }: SecurityReportProps) {
  if (!result) return null;

  const scoreColor = result.score >= 75 ? "text-safe" : result.score >= 50 ? "text-warning" : "text-danger";
  const scoreBg = result.score >= 75 ? "bg-safe/10" : result.score >= 50 ? "bg-warning/10" : "bg-danger/10";
  const scoreBorder = result.score >= 75 ? "border-safe/20" : result.score >= 50 ? "border-warning/20" : "border-danger/20";
  
  const getSeverityIcon = (status: string) => {
    switch (status) {
      case "safe": return <ShieldCheck className="w-5 h-5 text-safe" />;
      case "warning": return <ShieldAlert className="w-5 h-5 text-warning" />;
      case "danger": return <ShieldX className="w-5 h-5 text-danger" />;
      default: return <Info className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-3xl border-white/10 p-0 rounded-[2rem] selection:bg-primary/30 scrollbar-hide">
        <div className="relative overflow-hidden">
          {/* Header Accents */}
          <div className={cn("absolute top-0 left-0 w-full h-1 bg-gradient-to-r", 
            result.score >= 75 ? "from-safe/60 via-safe to-transparent" : 
            result.score >= 50 ? "from-warning/60 via-warning to-transparent" : 
            "from-danger/60 via-danger to-transparent"
          )} />
          
          <div className="p-8 md:p-12">
            <DialogHeader className="mb-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className={cn("p-4 rounded-2xl border border-white/5", scoreBg)}>
                    <FileText className={cn("w-8 h-8", scoreColor)} />
                  </div>
                  <div>
                    <DialogTitle className="text-3xl font-display font-bold text-white tracking-tight uppercase">
                      Advanced Security Audit
                    </DialogTitle>
                    <DialogDescription className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Report ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}-SEC-DENSE
                    </DialogDescription>
                  </div>
                </div>
                <div className={cn("px-8 py-4 rounded-3xl border flex flex-col items-center justify-center min-w-[140px]", scoreBg, scoreBorder)}>
                  <span className={cn("text-4xl font-display font-black leading-none", scoreColor)}>
                    {result.score}
                  </span>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="bg-white/[0.03] border border-white/5 rounded-[2rem] p-8 relative group">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-4 h-4 text-primary" />
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white">Executive Directive</h3>
                </div>
                <p className="text-xl text-foreground font-medium leading-relaxed italic border-l-2 border-primary/40 pl-6">
                  {result.classification === "safe" 
                    ? "The network environment exhibits standard compliance parameters. Low probability of passive interception."
                    : result.classification === "moderate"
                    ? "Heuristics detect non-critical inconsistencies in encryption or routing. Elevated caution is mandatory."
                    : "CRITICAL BREACH PARAMETERS DETECTED. Network integrity is compromised. Immediate disconnection advised."}
                </p>
              </div>
            </DialogHeader>

            {/* Analysis Grid */}
            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <Database className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-display font-bold text-white uppercase tracking-widest">Heuristic breakdown</h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {result.checks.map((check, i) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={check.name} 
                      className="flex items-start justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="mt-1 p-2 bg-black/40 rounded-lg border border-white/5">
                          {getSeverityIcon(check.status)}
                        </div>
                        <div>
                          <h4 className="text-white font-bold mb-1">{check.name}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed max-w-md italic">{check.detail}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">Impact</div>
                        <div className={cn("text-lg font-display font-black", 
                          check.score >= 30 ? "text-safe" : check.score >= 15 ? "text-warning" : "text-danger"
                        )}>
                          +{check.score}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Security Recommendations */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-display font-bold text-white uppercase tracking-widest">Actionable Countermeasures</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-primary/5 border border-primary/10 group hover:border-primary/30 transition-colors">
                      <div className="p-1 rounded-full bg-primary/10 mt-0.5 group-hover:bg-primary/20 transition-colors shrink-0">
                        <ChevronRight className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground/80 font-medium group-hover:text-foreground transition-colors">
                        {rec}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Context */}
              <section className="pt-8 border-t border-white/5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
                       <Lock className="w-3 h-3" /> Enc Type
                    </div>
                    <div className="text-xs font-bold text-white uppercase">WPA2-AES (Simulated)</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
                       <Globe className="w-3 h-3" /> Proxy Node
                    </div>
                    <div className="text-xs font-bold text-white uppercase">G-GUARD-ALPHA-09</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
                       <Database className="w-3 h-3" /> Latency
                    </div>
                    <div className="text-xs font-bold text-white uppercase">14ms Heuristic Delay</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-2">
                       <Info className="w-3 h-3" /> Entropy
                    </div>
                    <div className="text-xs font-bold text-white uppercase">High Accuracy Level</div>
                  </div>
                </div>
              </section>
            </div>

            <div className="mt-16 flex items-center justify-between gap-6">
               <button 
                onClick={onClose}
                className="flex-1 h-14 rounded-2xl bg-white/5 border border-white/10 text-white font-display font-bold uppercase tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
               >
                 Close Report
               </button>
               <button className="flex-1 h-14 rounded-2xl bg-primary text-primary-foreground font-display font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-3 cursor-pointer">
                 <Download className="w-5 h-5" />
                 Download PDF
               </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
