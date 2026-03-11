import { motion } from "framer-motion";
import { Shield, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

interface GaugeProps {
  score?: number;
  isScanning?: boolean;
}

export function Gauge({ score = 0, isScanning = false }: GaugeProps) {
  const radius = 140;
  const stroke = 14;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let colorClass = "text-primary";
  if (score > 0) {
    if (score < 50) colorClass = "text-danger";
    else if (score < 75) colorClass = "text-warning";
    else colorClass = "text-safe";
  }

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Glow during scan */}
      {isScanning && (
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/5 blur-2xl"
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* SVG Arc Progress */}
      <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg] relative z-10 drop-shadow-xl">
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="text-muted"
        />
        <motion.circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className={cn("transition-colors duration-500", colorClass)}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: isScanning ? circumference : strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>

      {/* Scanning Radar Sweep Overlay */}
      {isScanning && (
        <motion.div
          className="absolute w-full h-full rounded-full border-t-4 border-t-primary/80 z-20 pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Inner Content */}
      <div className="absolute flex flex-col items-center justify-center text-center z-30">
        {isScanning ? (
          <motion.div 
            animate={{ opacity: [0.5, 1, 0.5] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center"
          >
            <Wifi className="w-12 h-12 text-primary mb-3 animate-pulse" />
            <span className="text-xs font-mono text-primary uppercase tracking-[0.3em]">Analyzing</span>
          </motion.div>
        ) : score > 0 ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center"
          >
            <span className={cn("text-7xl font-display font-bold tracking-tighter drop-shadow-md", colorClass)}>
              {score}
            </span>
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">
              Security Score
            </span>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center">
            <Shield className="w-14 h-14 text-muted-foreground/30 mb-3" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              Ready to Scan
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
