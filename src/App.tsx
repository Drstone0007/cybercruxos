/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  Shield, 
  Zap, 
  Activity, 
  Globe, 
  Cpu, 
  Database, 
  Wifi, 
  AlertTriangle,
  Lock,
  Unlock,
  Crosshair,
  Radio,
  Power
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// --- Components ---

const Terminal = () => {
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] CyberCrux OS v4.2.0 initialized.",
    "[AUTH] User 'ADMIN' authenticated via biometric scan.",
    "[NETWORK] Establishing secure tunnel to ORB-7...",
    "[NETWORK] Connection established. Latency: 12ms.",
    "[SYSTEM] Monitoring kinetic cyber vectors...",
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLogs = [
        `[SCAN] Analyzing packet stream from node ${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}...`,
        `[THREAT] Minor intrusion attempt detected at port ${Math.floor(Math.random() * 65535)}. Blocked.`,
        `[SYSTEM] Entropy levels stable at ${Math.random().toFixed(4)}.`,
        `[KINETIC] Orb rotation synchronized with orbital decay.`,
      ];
      setLogs(prev => [...prev, newLogs[Math.floor(Math.random() * newLogs.length)]].slice(-50));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <Card className="bg-black/80 border-primary/30 h-full flex flex-col font-mono text-xs overflow-hidden">
      <div className="bg-primary/10 px-3 py-1 border-b border-primary/30 flex justify-between items-center">
        <div className="flex items-center gap-2 text-primary">
          <TerminalIcon size={14} />
          <span className="font-bold uppercase tracking-wider">System Terminal</span>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-primary/50" />
          <div className="w-2 h-2 rounded-full bg-secondary/50" />
          <div className="w-2 h-2 rounded-full bg-destructive/50" />
        </div>
      </div>
      <ScrollArea className="flex-1 p-3" ref={scrollRef}>
        {logs.map((log, i) => (
          <div key={i} className="mb-1">
            <span className="text-primary/50 mr-2">[{new Date().toLocaleTimeString()}]</span>
            <span className={log.includes('THREAT') ? 'text-destructive' : log.includes('SYSTEM') ? 'text-accent' : 'text-primary'}>
              {log}
            </span>
          </div>
        ))}
        <div className="flex items-center">
          <span className="text-primary mr-2">root@cybercrux:~$</span>
          <span className="w-2 h-4 bg-primary animate-pulse" />
        </div>
      </ScrollArea>
    </Card>
  );
};

const NukeOrb = () => {
  return (
    <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden">
      {/* Outer Rings */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-[90%] h-[90%] border border-primary/20 rounded-full border-dashed"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-[75%] h-[75%] border border-secondary/20 rounded-full border-dotted"
      />
      
      {/* Core */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute w-full h-full bg-primary/5 rounded-full blur-2xl"
        />
        <div className="z-10 text-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Globe className="w-24 h-24 text-primary mb-2 mx-auto drop-shadow-[0_0_15px_rgba(0,255,0,0.5)]" />
          </motion.div>
          <div className="font-mono text-xl font-bold text-primary glitch-text">NUKE ORB</div>
          <div className="font-mono text-[10px] text-primary/50 uppercase tracking-[0.3em]">Kinetic Sync: Active</div>
        </div>

        {/* Orbiting Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "linear" }}
            className="absolute w-full h-full"
            style={{ transform: `rotate(${i * 45}deg)` }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#00ff00]" />
          </motion.div>
        ))}
      </div>

      {/* Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-primary" />
      </div>
    </div>
  );
};

const SystemStatus = () => {
  const [stats, setStats] = useState({
    cpu: 42,
    ram: 68,
    net: 124,
    temp: 54
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        cpu: Math.floor(Math.random() * 30) + 30,
        ram: Math.floor(Math.random() * 10) + 60,
        net: Math.floor(Math.random() * 200) + 50,
        temp: Math.floor(Math.random() * 5) + 50
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      <Card className="bg-black/60 border-primary/20 p-3 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[10px] uppercase text-primary/70">
          <div className="flex items-center gap-1"><Cpu size={12} /> CPU Load</div>
          <span>{stats.cpu}%</span>
        </div>
        <div className="h-1 bg-primary/10 w-full overflow-hidden">
          <motion.div 
            animate={{ width: `${stats.cpu}%` }}
            className="h-full bg-primary shadow-[0_0_5px_#00ff00]"
          />
        </div>
      </Card>
      <Card className="bg-black/60 border-primary/20 p-3 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[10px] uppercase text-primary/70">
          <div className="flex items-center gap-1"><Database size={12} /> RAM Usage</div>
          <span>{stats.ram}%</span>
        </div>
        <div className="h-1 bg-primary/10 w-full overflow-hidden">
          <motion.div 
            animate={{ width: `${stats.ram}%` }}
            className="h-full bg-primary shadow-[0_0_5px_#00ff00]"
          />
        </div>
      </Card>
      <Card className="bg-black/60 border-primary/20 p-3 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[10px] uppercase text-primary/70">
          <div className="flex items-center gap-1"><Wifi size={12} /> Net Throughput</div>
          <span>{stats.net} MB/s</span>
        </div>
        <div className="h-1 bg-primary/10 w-full overflow-hidden">
          <motion.div 
            animate={{ width: `${(stats.net / 300) * 100}%` }}
            className="h-full bg-secondary shadow-[0_0_5px_#ff6600]"
          />
        </div>
      </Card>
      <Card className="bg-black/60 border-primary/20 p-3 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[10px] uppercase text-primary/70">
          <div className="flex items-center gap-1"><Activity size={12} /> Core Temp</div>
          <span>{stats.temp}°C</span>
        </div>
        <div className="h-1 bg-primary/10 w-full overflow-hidden">
          <motion.div 
            animate={{ width: `${stats.temp}%` }}
            className="h-full bg-accent shadow-[0_0_5px_#00ffff]"
          />
        </div>
      </Card>
    </div>
  );
};

const TacticalMap = () => {
  return (
    <Card className="bg-black/80 border-primary/30 h-full relative overflow-hidden p-4">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full grid grid-cols-10 grid-rows-10">
          {[...Array(100)].map((_, i) => (
            <div key={i} className="border border-primary/20" />
          ))}
        </div>
      </div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-primary">
            <Globe size={16} />
            <span className="font-bold uppercase tracking-widest text-sm">Tactical Grid</span>
          </div>
          <Badge variant="outline" className="border-primary/50 text-primary text-[10px]">Sector 7-G</Badge>
        </div>
        <div className="flex-1 flex items-center justify-center relative">
          {/* Mock Map Content */}
          <div className="w-full h-full border border-primary/10 rounded relative">
            <motion.div 
              animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute w-4 h-4 text-destructive"
            >
              <Crosshair size={16} />
            </motion.div>
            <motion.div 
              animate={{ x: [200, 150, 200], y: [100, 150, 100] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute w-4 h-4 text-primary"
            >
              <Shield size={16} />
            </motion.div>
            <div className="absolute bottom-4 right-4 text-[10px] font-mono text-primary/40">
              LAT: 34.0522° N<br />
              LON: 118.2437° W
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

// --- Main App ---

export default function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  if (isLocked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
        <div className="crt-overlay" />
        <div className="scanline" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="z-20 text-center"
        >
          <div className="mb-8">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Lock className="w-24 h-24 text-primary mx-auto mb-4" />
            </motion.div>
            <h1 className="text-4xl font-bold text-primary tracking-tighter glitch-text mb-2">CYBERCRUX OS</h1>
            <p className="text-primary/50 font-mono text-sm uppercase tracking-widest">Military Kinetic Cyber Interface</p>
          </div>
          
          <Card className="bg-black/60 border-primary/30 p-8 w-80 backdrop-blur-md">
            <div className="space-y-4">
              <div className="space-y-2 text-left">
                <label className="text-[10px] uppercase text-primary/70 font-mono">Access Code</label>
                <div className="relative">
                  <input 
                    type="password" 
                    defaultValue="••••••••"
                    className="w-full bg-black border border-primary/30 p-2 text-primary font-mono focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <Button 
                onClick={() => setIsLocked(false)}
                className="w-full bg-primary text-black hover:bg-primary/80 font-bold uppercase tracking-widest"
              >
                Initialize System
              </Button>
            </div>
          </Card>
          
          <div className="mt-8 flex justify-center gap-4">
            <div className="flex items-center gap-2 text-[10px] text-primary/40 font-mono uppercase">
              <Radio size={12} /> Signal: Encrypted
            </div>
            <div className="flex items-center gap-2 text-[10px] text-primary/40 font-mono uppercase">
              <Zap size={12} /> Power: Stable
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col p-4 gap-4 relative overflow-hidden">
        <div className="crt-overlay" />
        <div className="scanline" />

        {/* Header */}
        <header className="flex justify-between items-center border-b border-primary/30 pb-4 z-20">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-2">
              <Crosshair className="text-black" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter text-primary">CYBERCRUX <span className="text-secondary">OS</span></h1>
              <div className="flex items-center gap-2 text-[10px] font-mono text-primary/50 uppercase">
                <Badge variant="outline" className="border-primary/30 text-primary text-[8px] px-1 h-4">v4.2.0</Badge>
                <span>Kinetic Cyber Node: ALPHA-9</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-4">
              <div className="text-right">
                <div className="text-[10px] text-primary/50 uppercase font-mono">Global Threat Level</div>
                <div className="text-destructive font-bold text-sm uppercase">Elevated (DEFCON 3)</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-primary/50 uppercase font-mono">System Integrity</div>
                <div className="text-primary font-bold text-sm uppercase">98.4% Nominal</div>
              </div>
            </div>
            <Separator orientation="vertical" className="h-8 bg-primary/20" />
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsLocked(true)}
              className="text-primary hover:bg-primary/10"
            >
              <Power size={20} />
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden z-20">
          {/* Left Column: System Control */}
          <div className="lg:col-span-3 flex flex-col gap-4 overflow-hidden">
            <Card className="bg-black/60 border-primary/30 p-4 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary mb-2">
                <Zap size={16} />
                <span className="font-bold uppercase tracking-widest text-sm">Operations</span>
              </div>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start border-primary/30 text-primary hover:bg-primary/10 gap-2 text-xs uppercase">
                  <Shield size={14} /> Firewall Breach
                </Button>
                <Button variant="outline" className="w-full justify-start border-primary/30 text-primary hover:bg-primary/10 gap-2 text-xs uppercase">
                  <Activity size={14} /> Kinetic Pulse
                </Button>
                <Button variant="outline" className="w-full justify-start border-primary/30 text-primary hover:bg-primary/10 gap-2 text-xs uppercase">
                  <Globe size={14} /> Satellite Uplink
                </Button>
                <Button variant="outline" className="w-full justify-start border-secondary/30 text-secondary hover:bg-secondary/10 gap-2 text-xs uppercase">
                  <AlertTriangle size={14} /> Emergency Purge
                </Button>
              </div>
            </Card>

            <Card className="bg-black/60 border-primary/30 p-4 flex-1 flex flex-col gap-4 overflow-hidden">
              <div className="flex items-center gap-2 text-primary mb-2">
                <Activity size={16} />
                <span className="font-bold uppercase tracking-widest text-sm">Biometrics</span>
              </div>
              <div className="flex-1 flex items-center justify-center border border-primary/10 relative group">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-center">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Crosshair className="w-16 h-16 text-primary/40 mx-auto" />
                  </motion.div>
                  <div className="text-[10px] font-mono text-primary/60 mt-2 uppercase">Scanning...</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono uppercase text-primary/50">
                <div>Heart Rate: 72 BPM</div>
                <div>Stress: Low</div>
                <div>Oxygen: 98%</div>
                <div>Neural: Sync</div>
              </div>
            </Card>
          </div>

          {/* Center Column: Visualization */}
          <div className="lg:col-span-6 flex flex-col gap-4 overflow-hidden">
            <Tabs defaultValue="overview" className="flex-1 flex flex-col overflow-hidden" onValueChange={setActiveTab}>
              <div className="flex justify-center mb-2">
                <TabsList className="bg-black/40 border border-primary/20 p-1">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-black text-[10px] uppercase font-bold tracking-widest px-6">Overview</TabsTrigger>
                  <TabsTrigger value="tactical" className="data-[state=active]:bg-primary data-[state=active]:text-black text-[10px] uppercase font-bold tracking-widest px-6">Tactical</TabsTrigger>
                  <TabsTrigger value="network" className="data-[state=active]:bg-primary data-[state=active]:text-black text-[10px] uppercase font-bold tracking-widest px-6">Network</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="overview" className="flex-1 mt-0 focus-visible:outline-none">
                <Card className="bg-black/40 border-primary/30 h-full flex flex-col p-4 relative overflow-hidden">
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="outline" className="bg-primary/10 border-primary text-primary animate-pulse">LIVE FEED</Badge>
                  </div>
                  <NukeOrb />
                  <div className="mt-auto">
                    <SystemStatus />
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="tactical" className="flex-1 mt-0 focus-visible:outline-none">
                <TacticalMap />
              </TabsContent>

              <TabsContent value="network" className="flex-1 mt-0 focus-visible:outline-none">
                <Card className="bg-black/40 border-primary/30 h-full p-4 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Wifi size={16} />
                    <span className="font-bold uppercase tracking-widest text-sm">Network Topology</span>
                  </div>
                  <div className="flex-1 border border-primary/10 rounded flex items-center justify-center">
                    <div className="text-center p-8">
                      <Globe className="w-32 h-32 text-primary/20 mx-auto mb-4" />
                      <p className="text-primary/40 font-mono text-xs uppercase">Mapping global nodes...</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column: Logs & Intel */}
          <div className="lg:col-span-3 flex flex-col gap-4 overflow-hidden">
            <div className="flex-1 overflow-hidden">
              <Terminal />
            </div>
            
            <Card className="bg-black/60 border-primary/30 p-4">
              <div className="flex items-center gap-2 text-primary mb-4">
                <AlertTriangle size={16} />
                <span className="font-bold uppercase tracking-widest text-sm">Alerts</span>
              </div>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <div className="w-1 h-8 bg-destructive" />
                  <div>
                    <div className="text-[10px] font-bold text-destructive uppercase">Critical Alert</div>
                    <div className="text-[11px] text-foreground/80">Unauthorized access attempt in Sector 4.</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-1 h-8 bg-secondary" />
                  <div>
                    <div className="text-[10px] font-bold text-secondary uppercase">System Warning</div>
                    <div className="text-[11px] text-foreground/80">Orbital sync at 82%. Recalibrating...</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </main>

        {/* Footer */}
        <footer className="flex justify-between items-center text-[10px] font-mono text-primary/40 uppercase tracking-widest border-t border-primary/20 pt-2 z-20">
          <div className="flex gap-4">
            <span>Lat: 34.0522° N</span>
            <span>Lon: 118.2437° W</span>
            <span>Alt: 42.5km</span>
          </div>
          <div className="flex gap-4">
            <span>Enc: AES-256-GCM</span>
            <span>Sig: RSA-4096</span>
            <span className="text-primary animate-pulse">● System Online</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
