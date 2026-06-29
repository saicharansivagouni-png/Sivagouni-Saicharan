import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Play, Pause, RotateCcw, Volume2, VolumeX, Sliders, Activity, Disc, Zap, Eye, Radio, Shield, Cpu, Maximize2, Minimize2, Info, PlusCircle, Trash2 } from 'lucide-react';

interface GravityNode {
  id: string;
  x: number;
  y: number;
  mass: number;
  hue: number;
  pulse: number;
}

interface SynthPad {
  note: string;
  freq: number;
  key: string;
  color: string;
}

const SYNTH_SCALE: SynthPad[] = [
  { note: 'C3 (Sub Aether)', freq: 130.81, key: '1', color: '#00f0ff' },
  { note: 'D3 (Nebula Drift)', freq: 146.83, key: '2', color: '#00d4ff' },
  { note: 'E3 (Ion Pulse)', freq: 164.81, key: '3', color: '#38b6ff' },
  { note: 'G3 (Quantum Orbit)', freq: 196.00, key: '4', color: '#7a5cf5' },
  { note: 'A3 (Dark Matter)', freq: 220.00, key: '5', color: '#a838ff' },
  { note: 'C4 (Solar Flare)', freq: 261.63, key: '6', color: '#e028f0' },
  { note: 'D4 (Photon Beam)', freq: 293.66, key: '7', color: '#ff0077' },
  { note: 'E4 (Starlight)', freq: 329.63, key: '8', color: '#ff385c' },
  { note: 'G4 (Cosmic Echo)', freq: 392.00, key: '9', color: '#ff7a00' },
  { note: 'A4 (Supernova)', freq: 440.00, key: '0', color: '#ffaa00' },
  { note: 'C5 (Hyperdrive)', freq: 523.25, key: '-', color: '#ffd700' },
  { note: 'D5 (Singularity)', freq: 587.33, key: '=', color: '#ffffff' },
];

export const AetheriaSandbox: React.FC = () => {
  // Engine State
  const [engineInitialized, setEngineInitialized] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [visualMode, setVisualMode] = useState<'stardust' | 'cyber_grid' | 'deep_nebula' | 'solar_flare'>('deep_nebula');
  const [showControls, setShowControls] = useState<boolean>(true);
  const [synthMinimized, setSynthMinimized] = useState<boolean>(false);
  
  // Physics & Visual Sliders
  const [particleCount, setParticleCount] = useState<number>(450);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.2);
  const [gravityStrength, setGravityStrength] = useState<number>(1.8);
  const [forceRadius, setForceRadius] = useState<number>(150);
  const [trailPersistence, setTrailPersistence] = useState<number>(0.15);
  const [audioReactivity, setAudioReactivity] = useState<number>(2.5);

  // Audio Synth State
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [activePads, setActivePads] = useState<string[]>([]);
  const [delayTime, setDelayTime] = useState<number>(0.35);
  const [filterCutoff, setFilterCutoff] = useState<number>(2400);

  // Telemetry HUD State
  const [entropy, setEntropy] = useState<number>(42);
  const [harmonics, setHarmonics] = useState<number>(180);
  const [fps, setFps] = useState<number>(60);
  const [gravityNodes, setGravityNodes] = useState<GravityNode[]>([]);
  const [telemetryHistory, setTelemetryHistory] = useState<{ e: number; h: number }[]>([]);

  // Refs for Animation & Web Audio
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);

  // Particle Engine Memory
  const particlesRef = useRef<any[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  // Initialize Particles
  const initParticles = (count: number, width: number, height: number, mode: string) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      let hue = 180;
      if (mode === 'stardust') hue = 45 + Math.random() * 30; // Gold/White
      else if (mode === 'cyber_grid') hue = 160 + Math.random() * 40; // Cyan/Green
      else if (mode === 'deep_nebula') hue = 260 + Math.random() * 80; // Purple/Magenta
      else if (mode === 'solar_flare') hue = 10 + Math.random() * 35; // Red/Orange

      pts.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        baseSize: 1 + Math.random() * 2.5,
        size: 2,
        hue,
        lightness: 50 + Math.random() * 40,
        alpha: 0.4 + Math.random() * 0.6,
        mass: 0.8 + Math.random() * 1.5,
        gridX: Math.floor(Math.random() * 20) * 40,
        gridY: Math.floor(Math.random() * 15) * 40,
      });
    }
    particlesRef.current = pts;
  };

  // Initialize Web Audio Engine
  const initializeAudioEngine = () => {
    if (audioCtxRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.6, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterCutoff, ctx.currentTime);
      filter.Q.setValueAtTime(4, ctx.currentTime);

      const delay = ctx.createDelay();
      delay.delayTime.setValueAtTime(delayTime, ctx.currentTime);
      
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.4, ctx.currentTime);

      // Routing: Master -> Filter -> Analyser -> Destination
      // Delay routing
      filter.connect(analyser);
      analyser.connect(ctx.destination);
      
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(filter);

      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      masterGainRef.current = masterGain;
      filterNodeRef.current = filter;
      delayNodeRef.current = delay;

      setEngineInitialized(true);
    } catch (e) {
      console.error('Web Audio initialization failed:', e);
      setEngineInitialized(true); // Fallback to visual-only mode
    }
  };

  // Trigger Polyphonic Synth Note
  const triggerPadSound = (pad: SynthPad) => {
    setActivePads(prev => [...new Set([...prev, pad.note])]);
    setTimeout(() => {
      setActivePads(prev => prev.filter(n => n !== pad.note));
    }, 400);

    if (!audioCtxRef.current || !filterNodeRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;

    // Dual Oscillator Voice
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const voiceGain = ctx.createGain();

    osc1.type = visualMode === 'cyber_grid' ? 'sawtooth' : visualMode === 'solar_flare' ? 'triangle' : 'sine';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(pad.freq, now);
    osc2.frequency.setValueAtTime(pad.freq * 1.5, now); // Fifth harmonic

    // Envelope
    voiceGain.gain.setValueAtTime(0.001, now);
    voiceGain.gain.exponentialRampToValueAtTime(0.25, now + 0.05); // Attack
    voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8); // Release

    osc1.connect(voiceGain);
    osc2.connect(voiceGain);
    voiceGain.connect(filterNodeRef.current);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.9);
    osc2.stop(now + 1.9);

    // Place a temporary gravity well at random canvas spot on note play
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const newWell: GravityNode = {
        id: `well-${Date.now()}-${Math.random()}`,
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        mass: 30 + Math.random() * 40,
        hue: parseInt(pad.color.replace('#', ''), 16) % 360 || 200,
        pulse: 1.0
      };
      setGravityNodes(prev => [...prev.slice(-4), newWell]);
    }
  };

  // Keyboard listener for sound grid
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const pad = SYNTH_SCALE.find(p => p.key.toLowerCase() === e.key.toLowerCase());
      if (pad) triggerPadSound(pad);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visualMode, filterCutoff]);

  // Update Audio filter & delay on slider change
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.frequency.setValueAtTime(filterCutoff, audioCtxRef.current.currentTime);
    }
  }, [filterCutoff]);

  useEffect(() => {
    if (delayNodeRef.current && audioCtxRef.current) {
      delayNodeRef.current.delayTime.setValueAtTime(delayTime, audioCtxRef.current.currentTime);
    }
  }, [delayTime]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(isMuted ? 0 : 0.6, audioCtxRef.current.currentTime);
    }
  }, [isMuted]);

  // Canvas Resize & Particle Engine Loop
  useEffect(() => {
    if (!engineInitialized) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animId: number;
    let lastFrameTime = performance.now();
    let frameCount = 0;
    let fpsTimer = performance.now();

    const handleResize = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      initParticles(particleCount, canvas.width, canvas.height, visualMode);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Audio frequency buffer
    const freqData = new Uint8Array(64);

    const renderLoop = () => {
      const now = performance.now();
      frameCount++;
      if (now - fpsTimer >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - fpsTimer)));
        frameCount = 0;
        fpsTimer = now;
      }

      if (!isPaused) {
        // Audio reactivity reading
        let audioLevel = 0;
        if (analyserRef.current) {
          analyserRef.current.getByteFrequencyData(freqData);
          const sum = freqData.reduce((a, b) => a + b, 0);
          audioLevel = (sum / freqData.length / 255) * audioReactivity;
          
          if (frameCount % 15 === 0) {
            setHarmonics(Math.round(40 + audioLevel * 300));
            setEntropy(Math.round(20 + Math.random() * 30 + audioLevel * 40));
            setTelemetryHistory(prev => [...prev.slice(-25), { e: 30 + audioLevel * 50 + Math.random() * 15, h: 100 + audioLevel * 200 }]);
          }
        }

        // Draw Trails Background
        ctx.fillStyle = `rgba(10, 10, 18, ${trailPersistence})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw Cyber Grid Overlay if mode active
        if (visualMode === 'cyber_grid') {
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
          ctx.lineWidth = 1;
          const gridSize = 60;
          for (let x = 0; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
          }
          for (let y = 0; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
          }
        }

        // Draw & Update Gravity Wells
        gravityNodes.forEach(node => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.mass * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${node.hue}, 100%, 70%, 0.2)`;
          ctx.fill();
          ctx.strokeStyle = `hsla(${node.hue}, 100%, 80%, 0.6)`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Pulsing outer ring
          ctx.beginPath();
          ctx.arc(node.x, node.y, (node.mass * 0.8) + Math.sin(now * 0.005) * 10, 0, Math.PI * 2);
          ctx.strokeStyle = `hsla(${node.hue}, 100%, 60%, 0.15)`;
          ctx.stroke();
        });

        // Mouse Cursor Force Field Ring
        if (mouseRef.current.active) {
          ctx.beginPath();
          ctx.arc(mouseRef.current.x, mouseRef.current.y, forceRadius, 0, Math.PI * 2);
          ctx.strokeStyle = visualMode === 'solar_flare' ? 'rgba(255, 56, 92, 0.25)' : 'rgba(0, 240, 255, 0.25)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Physics & Particle Drawing
        const pts = particlesRef.current;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];

          // Cyber grid alignment behavior
          if (visualMode === 'cyber_grid') {
            const dxGrid = p.gridX - p.x;
            const dyGrid = p.gridY - p.y;
            p.vx += dxGrid * 0.001;
            p.vy += dyGrid * 0.001;
          }

          // Mouse Attraction / Repulsion
          if (mouseRef.current.active) {
            const dx = mouseRef.current.x - p.x;
            const dy = mouseRef.current.y - p.y;
            const distSq = dx * dx + dy * dy;
            const minDist = forceRadius * forceRadius;

            if (distSq < minDist && distSq > 10) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / forceRadius) * gravityStrength * (visualMode === 'solar_flare' ? -1.5 : 1.2);
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Gravity Wells Attraction
          for (let g = 0; g < gravityNodes.length; g++) {
            const gn = gravityNodes[g];
            const gx = gn.x - p.x;
            const gy = gn.y - p.y;
            const gDistSq = gx * gx + gy * gy;
            if (gDistSq > 50 && gDistSq < 40000) {
              const gDist = Math.sqrt(gDistSq);
              const gForce = (gn.mass / gDistSq) * gravityStrength * 8;
              p.vx += (gx / gDist) * gForce;
              p.vy += (gy / gDist) * gForce;
            }
          }

          // Apply Velocity & Friction
          p.x += p.vx * speedMultiplier * (1 + audioLevel * 0.8);
          p.y += p.vy * speedMultiplier * (1 + audioLevel * 0.8);
          p.vx *= 0.985;
          p.vy *= 0.985;

          // Boundary Wraparound
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          // Render Particle
          p.size = p.baseSize * (1 + audioLevel * 1.5);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 100%, ${p.lightness}%, ${p.alpha})`;
          ctx.fill();

          // Connect nearby particles in Deep Nebula or Cyber Grid
          if ((visualMode === 'deep_nebula' || visualMode === 'cyber_grid') && i % 4 === 0) {
            for (let j = i + 1; j < Math.min(pts.length, i + 12); j++) {
              const p2 = pts[j];
              const cdx = p.x - p2.x;
              const cdy = p.y - p2.y;
              if (cdx * cdx + cdy * cdy < 2500) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `hsla(${p.hue}, 100%, 70%, 0.12)`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
              }
            }
          }
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [engineInitialized, isPaused, visualMode, particleCount, speedMultiplier, gravityStrength, forceRadius, trailPersistence, gravityNodes]);

  // Reinit particles when count or mode changes
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;
    initParticles(particleCount, containerRef.current.clientWidth, containerRef.current.clientHeight, visualMode);
  }, [particleCount, visualMode]);

  // Mouse Handlers on Canvas
  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    };
  };

  const handleCanvasMouseLeave = () => {
    mouseRef.current.active = false;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newWell: GravityNode = {
      id: `well-${Date.now()}`,
      x,
      y,
      mass: 40 + Math.random() * 50,
      hue: Math.floor(Math.random() * 360),
      pulse: 1.0
    };
    setGravityNodes(prev => [...prev.slice(-6), newWell]);
  };

  return (
    <div className="relative w-full h-[calc(100vh-80px)] min-h-[700px] bg-[#0a0a12] text-white overflow-hidden rounded-[32px] border border-cyan-500/30 shadow-2xl flex flex-col select-none font-sans">
      
      {/* UNLOCK / INITIALIZE ENGINE LANDING SCREEN */}
      {!engineInitialized && (
        <div className="absolute inset-0 z-50 bg-[#0a0a12]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
          <div className="relative mb-8 group">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />
            <div className="relative w-28 h-28 rounded-full bg-black border-2 border-cyan-400 flex items-center justify-center shadow-2xl">
              <Cpu className="w-14 h-14 text-cyan-400 animate-spin" style={{ animationDuration: '12s' }} />
            </div>
          </div>

          <span className="text-xs font-mono tracking-[0.4em] uppercase text-cyan-400 font-bold mb-2">
            Quantum Generative Sandbox
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-white to-purple-400 bg-clip-text text-transparent">
            AETHERIA
          </h1>
          <p className="max-w-md text-sm text-gray-400 mt-3 leading-relaxed">
            A futuristic control dashboard merging high-speed particle canvas physics with polyphonic Web Audio synthesis.
          </p>

          <button
            onClick={initializeAudioEngine}
            className="mt-8 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-pink-500 text-black font-black text-sm tracking-widest uppercase transition-all shadow-xl shadow-cyan-500/25 hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-black" />
            <span>INITIALIZE ENGINE & SYNTH</span>
          </button>
          
          <span className="text-[10px] font-mono text-gray-500 mt-4">
            ⚠️ Web Audio Context unlocked upon initialization
          </span>
        </div>
      )}

      {/* SCI-FI TOP TELEMETRY HUD BAR */}
      <div className="relative z-20 h-16 bg-black/60 border-b border-white/10 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setShowControls(!showControls)}
            className="px-2.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold font-mono text-[10px] sm:text-xs hover:bg-cyan-500/20 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>{showControls ? 'HIDE DIALS' : 'SHOW DIALS'}</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <span className="font-mono text-xs sm:text-sm font-black tracking-wider bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent truncate">
              AETHERIA
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-xs text-cyan-300">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>MODE: {visualMode.toUpperCase()}</span>
          </div>
        </div>

        {/* Live Telemetry Numeric Counters */}
        <div className="flex items-center gap-6 font-mono text-xs">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-gray-500">ENTROPY:</span>
            <span className="text-pink-400 font-bold">{entropy} Ω</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-gray-500">HARMONICS:</span>
            <span className="text-purple-400 font-bold">{harmonics} Hz</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500">WELLS:</span>
            <span className="text-cyan-400 font-bold">{gravityNodes.length}</span>
          </div>
          <div className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
            {fps} FPS
          </div>
        </div>
      </div>

      {/* MAIN SANDBOX CANVAS + FLOATING CONTROL SIDEBAR */}
      <div ref={containerRef} className="relative flex-1 w-full h-full overflow-hidden flex">
        
        {/* PARTICLE PHYSICS CANVAS */}
        <canvas
          ref={canvasRef}
          onMouseMove={handleCanvasMouseMove}
          onMouseLeave={handleCanvasMouseLeave}
          onClick={handleCanvasClick}
          className="absolute inset-0 w-full h-full cursor-crosshair z-10 block"
        />

        {/* FLOATING GLASS SIDEBAR CONTROLS (LEFT) */}
        {showControls && (
          <div className="absolute lg:relative z-20 w-[calc(100%-32px)] sm:w-80 m-4 p-5 rounded-3xl bg-black/85 lg:bg-black/70 border border-white/15 backdrop-blur-2xl flex flex-col justify-between shadow-2xl max-h-[calc(100%-32px)] overflow-y-auto space-y-6">
          
          {/* Section 1: Visual Mode Switcher */}
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-gray-400 mb-3 uppercase tracking-wider">
              <span>⚡ Visual Field Matrix</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'stardust', label: 'Stardust', color: '#ffd700' },
                { id: 'cyber_grid', label: 'Cyber Grid', color: '#00f0ff' },
                { id: 'deep_nebula', label: 'Deep Nebula', color: '#a838ff' },
                { id: 'solar_flare', label: 'Solar Flare', color: '#ff385c' },
              ].map(m => (
                <button
                  key={m.id}
                  onClick={() => setVisualMode(m.id as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all border text-left flex items-center justify-between cursor-pointer ${
                    visualMode === m.id
                      ? 'bg-white/15 border-cyan-400 text-white shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{m.label}</span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Physics Modulators (Range Sliders) */}
          <div className="space-y-4 pt-4 border-t border-white/10 font-mono text-xs">
            <div className="text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>Quantum Dials</span>
            </div>

            {/* Slider: Density */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-gray-300">
                <span>Particle Density</span>
                <span className="text-cyan-400">{particleCount}</span>
              </div>
              <input
                type="range" min="100" max="900" step="50"
                value={particleCount} onChange={(e) => setParticleCount(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            {/* Slider: Speed */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-gray-300">
                <span>Field Velocity</span>
                <span className="text-purple-400">{speedMultiplier.toFixed(1)}x</span>
              </div>
              <input
                type="range" min="0.2" max="3.0" step="0.1"
                value={speedMultiplier} onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </div>

            {/* Slider: Gravity */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-gray-300">
                <span>Cursor Gravity</span>
                <span className="text-pink-400">{gravityStrength.toFixed(1)} G</span>
              </div>
              <input
                type="range" min="0.2" max="5.0" step="0.2"
                value={gravityStrength} onChange={(e) => setGravityStrength(Number(e.target.value))}
                className="w-full accent-pink-400 cursor-pointer"
              />
            </div>

            {/* Slider: Audio Reactivity */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-gray-300">
                <span>Synth Reactivity</span>
                <span className="text-amber-400">{audioReactivity.toFixed(1)}</span>
              </div>
              <input
                type="range" min="0.5" max="5.0" step="0.5"
                value={audioReactivity} onChange={(e) => setAudioReactivity(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Section 3: Telemetry Graph Sparkline */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex justify-between items-center font-mono text-[11px] text-gray-400 mb-2">
              <span>📈 REALTIME HARMONICS</span>
              <span className="text-emerald-400">● LIVE</span>
            </div>
            <div className="h-14 w-full bg-black/50 rounded-xl border border-white/5 p-2 flex items-end gap-1 overflow-hidden">
              {telemetryHistory.length === 0 ? (
                <div className="w-full text-center text-[10px] text-gray-600 self-center font-mono">Waiting for stream...</div>
              ) : (
                telemetryHistory.map((pt, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-sm transition-all"
                    style={{ height: `${Math.min(100, pt.e)}%` }}
                  />
                ))
              )}
            </div>
          </div>

          {/* Section 4: Engine Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center gap-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`flex-1 py-2.5 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isPaused ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-black" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'RESUME' : 'FREEZE'}</span>
            </button>

            <button
              onClick={() => setGravityNodes([])}
              title="Purge Gravity Nodes"
              className="px-3 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>PURGE ({gravityNodes.length})</span>
            </button>
          </div>

        </div>
        )}

        {/* BOTTOM SYNTHESIZER PAD DECK (FLOATING OVER CANVAS) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-5xl p-4 rounded-3xl bg-black/80 border border-white/20 backdrop-blur-2xl shadow-2xl animate-fadeIn">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Disc className={`w-5 h-5 text-cyan-400 ${activePads.length ? 'animate-spin' : ''}`} />
              <div>
                <span className="text-xs font-mono font-bold text-white tracking-wider block">
                  COSMIC SYNTHESIS GRID // POLYPHONIC
                </span>
                <span className="text-[10px] font-mono text-gray-400">
                  Click pads or use keys [1] to [=] to synthesize audio & drop quantum gravity nodes
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 font-mono text-xs">
                <span className="text-gray-400">CUTOFF:</span>
                <input
                  type="range" min="400" max="6000" step="200"
                  value={filterCutoff} onChange={(e) => setFilterCutoff(Number(e.target.value))}
                  className="w-20 accent-cyan-400 cursor-pointer"
                />
              </div>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isMuted ? 'bg-red-500/20 text-red-400' : 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40'
                }`}
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setSynthMinimized(!synthMinimized)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer flex items-center justify-center shrink-0"
                title={synthMinimized ? "Expand Keys" : "Minimize Keys"}
              >
                {synthMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Clickable Synth Keys Grid */}
          {!synthMinimized && (
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2">
            {SYNTH_SCALE.map((pad) => {
              const isPlaying = activePads.includes(pad.note);
              return (
                <button
                  key={pad.note}
                  onClick={() => triggerPadSound(pad)}
                  className={`relative p-3 rounded-2xl flex flex-col items-center justify-between transition-all cursor-pointer overflow-hidden border h-20 group ${
                    isPlaying
                      ? 'scale-95 shadow-xl border-white ring-2 ring-cyan-400'
                      : 'bg-white/[0.04] border-white/10 hover:border-white/40 hover:bg-white/[0.08]'
                  }`}
                  style={{
                    backgroundColor: isPlaying ? `${pad.color}33` : undefined,
                    borderColor: isPlaying ? pad.color : undefined
                  }}
                >
                  {/* Top neon indicator pill */}
                  <span
                    className={`w-4 h-1 rounded-full transition-all ${isPlaying ? 'w-8 shadow-md' : 'opacity-40'}`}
                    style={{ backgroundColor: pad.color }}
                  />

                  <div className="text-center my-1">
                    <span className="text-[11px] font-mono font-bold block text-white group-hover:text-cyan-300">
                      {pad.note.split(' ')[0]}
                    </span>
                    <span className="text-[8px] font-mono text-gray-400 block truncate max-w-[60px]">
                      {pad.note.split(' ')[1]?.replace('(', '').replace(')', '')}
                    </span>
                  </div>

                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/50 text-gray-400 border border-white/5">
                    KEY [{pad.key}]
                  </span>
                </button>
              );
            })}
          </div>
          )}
        </div>

        {/* CLICK CANVAS HINT PILL */}
        <div className="absolute top-4 right-6 z-10 pointer-events-none hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-[11px] font-mono text-gray-400 backdrop-blur-md">
          <PlusCircle className="w-3.5 h-3.5 text-cyan-400" />
          <span>Click canvas to place Quantum Gravity Wells</span>
        </div>

      </div>
    </div>
  );
};
