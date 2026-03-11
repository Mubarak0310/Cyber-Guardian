import { Radar } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScanButtonProps {
  onClick: () => void;
  isScanning: boolean;
}

export function ScanButton({ onClick, isScanning }: ScanButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isScanning}
      className={cn(
        "relative group px-10 py-5 rounded-full font-display font-bold tracking-widest text-lg uppercase overflow-hidden",
        "transition-all duration-300 ease-out z-10",
        isScanning 
          ? "bg-primary/10 text-primary border border-primary/30 cursor-wait shadow-[0_0_40px_-10px_hsl(var(--primary)/0.2)]"
          : "bg-primary text-primary-foreground hover:shadow-[0_0_50px_-5px_hsl(var(--primary)/0.5)] hover:-translate-y-1 active:translate-y-0 active:shadow-md"
      )}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        {isScanning ? (
          <>
            <Radar className="w-6 h-6 animate-spin" />
            Analyzing Traffic...
          </>
        ) : (
          "Run Security Scan"
        )}
      </span>
      
      {/* Hover glow effect background layer */}
      {!isScanning && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      )}
    </button>
  );
}
