import { Link } from "wouter";
import { ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none bg-radial-fade z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-danger/10 blur-[100px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <ShieldAlert className="w-20 h-20 text-danger mb-6 animate-pulse drop-shadow-[0_0_30px_hsl(var(--danger)/0.5)]" />
        <h1 className="text-5xl font-display font-bold mb-4 tracking-tight uppercase">404 - Breach Detected</h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-md font-mono">
          The sector you are attempting to access does not exist or has been quarantined.
        </p>
        <Link 
          href="/" 
          className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)] transition-all duration-300"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
