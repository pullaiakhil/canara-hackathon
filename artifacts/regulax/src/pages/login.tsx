import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/dashboard");
    }, 800);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#020817] flex items-center justify-center">
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[20%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[20%] right-[20%] h-[600px] w-[600px] rounded-full bg-emerald-600/20 blur-[150px] mix-blend-screen" />
        <div className="absolute top-[40%] left-[50%] h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6">
        {/* Left Side - Branding & Value Prop */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden lg:flex flex-col justify-center space-y-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 shadow-xl shadow-blue-500/20">
              <Activity className="h-7 w-7 text-white" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              RegulaX AI
            </span>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-5xl font-bold leading-tight text-white">
              Autonomous Compliance <br />
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Command Center
              </span>
            </h1>
            <p className="text-lg text-slate-400 max-w-md leading-relaxed">
              The premier intelligence layer for Indian banking compliance. Manage RBI circulars, mitigate branch risk, and automate reporting in real-time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-8">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-blue-500/10 p-2 border border-blue-500/20">
                <ShieldCheck className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Zero-Day Readiness</h3>
                <p className="text-sm text-slate-400 mt-1">Instant RBI parsing</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-emerald-500/10 p-2 border border-emerald-500/20">
                <Lock className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Bank-Grade Security</h3>
                <p className="text-sm text-slate-400 mt-1">End-to-end encryption</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-[440px] mx-auto"
        >
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-violet-500" />
            
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white">Sign In</h2>
              <p className="text-slate-400 mt-2 text-sm">Access your secure dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">Corporate Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="officer@bank.com" 
                    className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 h-11 focus-visible:ring-blue-500"
                    required
                    defaultValue="ravi.sharma@hdfc.com"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-300">Password</Label>
                    <a href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot password?</a>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    className="bg-slate-950/50 border-slate-800 text-white h-11 focus-visible:ring-blue-500"
                    required
                    defaultValue="••••••••"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <span>Access Command Center</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
