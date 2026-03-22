import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shield, Lock, Wifi, Zap, Eye, BarChart3, ChevronRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Landing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0" />
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg border border-primary/20 shadow-[0_0_15px_-3px_hsl(var(--primary)/0.4)]">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider text-white">CYBER-GUARDIAN</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Features</a>
          <a href="#security" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Security Protocol</a>
          <Link href="/dashboard">
            <Button variant="outline" className="text-xs font-mono uppercase tracking-widest border-primary/30 text-primary hover:bg-primary/10 cursor-pointer">
              Launch Engine
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-mono uppercase tracking-[0.2em] mb-8"
          >
            <Zap className="w-3 h-3 animate-pulse" />
            VOD-Powered Real-time Heuristic Analysis
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-white mb-8"
          >
            Public Wi-Fi, <br />
            <span className="bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent bg-300% animate-gradient">
              Guardian Protected.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed mb-12"
          >
            Detect man-in-the-middle attacks, DNS hijacking, and weak encryption protocols in milliseconds. Your digital shield for the untrusted world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-10 text-base font-display font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_-5px_hsl(var(--primary)/0.6)] cursor-pointer group">
                Begin Analysis
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="ghost" size="lg" className="h-14 px-10 text-base font-display font-bold uppercase tracking-widest border border-white/5 hover:bg-white/5 cursor-pointer">
              <Github className="mr-2 w-5 h-5" />
              OSS Protocol
            </Button>
          </motion.div>
        </div>

        {/* Hero Illustration Wrapper */}
        <motion.div
           initial={{ opacity: 0, y: 100 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
           className="mt-24 max-w-5xl mx-auto relative group"
        >
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-hover:bg-primary/30 transition-colors duration-1000" />
          <div className="relative rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl p-4 overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent shadow-[0_0_20px_hsl(var(--primary))]" />
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2600&auto=format&fit=crop"
              alt="Data Center Visualization"
              className="w-full h-auto rounded-2xl opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="relative z-10 py-32 px-6 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-sm font-mono text-primary uppercase tracking-[0.3em] mb-4">Security Modules</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">Multi-layer Defense Grid</h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Lock,
                title: "Encryption Audit",
                desc: "Real-time analysis of WPA3/WPA2 handshakes and protocol downgrades detection."
              },
              {
                icon: Eye,
                title: "Heuristic MITM",
                desc: "Live ARP table monitoring. Instantly flagged MAC-spoofing and traffic injection attempts."
              },
              {
                icon: BarChart3,
                title: "DNS Integrity",
                desc: "Sub-millisecond validation of recursive resolvers against global trusted fingerprints."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group relative overflow-hidden"
              >
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                <div className="p-4 bg-primary/10 rounded-2xl w-fit mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-display font-bold text-white mb-4">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed italic">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Security CTA Section */}
      <section id="security" className="relative z-10 py-32 px-6">
        <div className="max-w-4xl mx-auto rounded-[3rem] bg-gradient-to-b from-primary/20 to-transparent border border-primary/30 p-12 text-center overflow-hidden relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full -z-10" />
          <Wifi className="w-16 h-16 text-primary mx-auto mb-8 animate-pulse" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Ready to secure your session?</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto underline decoration-primary/30 decoration-2 underline-offset-4">
            Deployment takes seconds. Protection lasts your entire connection cycle. No registration required.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="h-16 px-12 text-lg font-display font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl cursor-pointer">
              Deploy Guardian Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-8 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto text-muted-foreground text-xs font-mono uppercase tracking-widest gap-8">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4" />
          <span>CYBER-GUARDIAN PROTOCOL v0.1.0</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Documentation</a>
          <a href="#" className="hover:text-primary transition-colors">API Keys</a>
        </div>
        <p>© 2026 DIGITAL SENTINEL SYSTEMS</p>
      </footer>
    </div>
  );
}
