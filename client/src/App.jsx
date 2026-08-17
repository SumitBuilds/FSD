import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Plus, User, ShieldCheck, Link2, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // GSAP context for the whole app
  const appRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar morphing
      ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top",
        onEnter: () => gsap.to("#navbar", { backgroundColor: "rgba(250, 248, 245, 0.6)", backdropFilter: "blur(16px)", color: "#0D0D12", border: "1px solid rgba(0,0,0,0.1)" }),
        onLeaveBack: () => gsap.to("#navbar", { backgroundColor: "transparent", backdropFilter: "blur(0px)", color: "#FAF8F5", border: "1px solid transparent" }),
      });

      // Hero animations
      gsap.from(".hero-text", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.2
      });

      // Philosophy Reveal
      gsap.from(".philosophy-text", {
        scrollTrigger: {
          trigger: "#philosophy",
          start: "top 60%"
        },
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out"
      });

      // Protocol Stacking
      const cards = gsap.utils.toArray(".protocol-card");
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: "top top",
            pin: true,
            pinSpacing: false,
          });
          gsap.to(card, {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
            scale: 0.9,
            opacity: 0.5,
            filter: "blur(20px)",
          });
        }
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="relative w-full overflow-hidden">
      <div className="noise-overlay"></div>
      
      {/* Navbar */}
      <nav id="navbar" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-4 rounded-full flex items-center gap-8 text-background transition-colors duration-300">
        <div className="font-sans font-bold text-lg tracking-tight">Lost & Found</div>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#features" className="hover:-translate-y-[1px] transition-transform">Features</a>
          <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform">Philosophy</a>
          <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocol</a>
        </div>
        <button className="magnetic-btn bg-accent text-primary px-5 py-2 rounded-full font-semibold text-sm">
          <span className="relative z-10">Report Item</span>
        </button>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative h-[100dvh] w-full flex flex-col justify-end p-8 md:p-16">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1541123437800-141315757b32?auto=format&fit=crop&q=80" alt="Dark marble luxury" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <h1 className="flex flex-col gap-2">
            <span className="hero-text font-sans font-bold text-4xl md:text-5xl text-background">Connection meets</span>
            <span className="hero-text font-drama italic text-7xl md:text-8xl text-background">Precision.</span>
          </h1>
          <p className="hero-text mt-6 text-background/80 text-lg max-w-xl font-sans">
            A centralized hub to report and recover lost items on campus. Secure, verified, and real-time.
          </p>
          <div className="hero-text mt-8 flex flex-wrap gap-4">
            <button className="magnetic-btn bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2">
              <span className="relative z-10">Browse Found Items</span>
              <Search className="relative z-10 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-32 px-4 md:px-16 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-sans font-bold text-3xl text-primary">Interactive Functional Artifacts</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Diagnostic Shuffler */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-2xl flex flex-col h-[400px]">
            <h3 className="font-sans font-bold text-xl mb-2">Quick Reporting</h3>
            <p className="text-sm text-slate mb-8">Instant multi-step item registration.</p>
            <div className="relative flex-1">
              <Shuffler />
            </div>
          </div>

          {/* Card 2: Telemetry Typewriter */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-2xl flex flex-col h-[400px]">
            <h3 className="font-sans font-bold text-xl mb-2">Easy Matching</h3>
            <p className="text-sm text-slate mb-8">Algorithmic pair detection.</p>
            <div className="flex-1 bg-primary text-accent font-mono p-4 rounded-xl text-sm overflow-hidden relative">
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                <span className="text-xs">Live Feed</span>
              </div>
              <Typewriter text={"> ALGORITHM STARTED\n> SCANNED 142 ITEMS\n> MATCH FOUND: MACBOOK PRO\n> NOTIFYING OWNER..."} />
            </div>
          </div>

          {/* Card 3: Cursor Protocol Scheduler */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-2xl flex flex-col h-[400px]">
            <h3 className="font-sans font-bold text-xl mb-2">Secure Handover</h3>
            <p className="text-sm text-slate mb-8">Verified administrative pickup.</p>
            <div className="flex-1 bg-primary/5 rounded-xl p-4 flex flex-col">
               <Scheduler />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="relative py-32 px-4 md:px-16 bg-primary text-background overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" alt="Architecture" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-8">
          <p className="philosophy-text font-sans text-xl text-background/60">Most campuses focus on: disorganized cardboard boxes.</p>
          <p className="philosophy-text font-drama italic text-5xl md:text-7xl leading-tight">
            We focus on: <span className="text-accent">guaranteed recovery.</span>
          </p>
        </div>
      </section>

      {/* Protocol */}
      <section id="protocol" className="bg-background">
        <ProtocolCard 
          step="01" 
          title="Report the Loss" 
          desc="Submit a detailed entry of your missing item with last known coordinates."
          visual={<DoubleHelix />}
        />
        <ProtocolCard 
          step="02" 
          title="Telemetry Match" 
          desc="Our systems continuously scan incoming found items against your report."
          visual={<LaserScan />}
        />
        <ProtocolCard 
          step="03" 
          title="Verified Retrieval" 
          desc="Present your unique cryptographic claim code at the central admin desk."
          visual={<Waveform />}
        />
      </section>

      {/* Get Started */}
      <section className="py-32 px-4 md:px-16 flex flex-col items-center text-center">
        <h2 className="font-drama italic text-5xl mb-6">Ready to find what's yours?</h2>
        <p className="font-sans text-slate max-w-md mb-10">Join the verified network of students recovering lost items securely.</p>
        <button className="magnetic-btn bg-primary text-accent px-12 py-5 rounded-[2rem] font-sans font-bold text-xl">
          <span className="relative z-10">Get Started</span>
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-background rounded-t-[4rem] px-8 py-16 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="font-sans font-bold text-2xl mb-4">Lost & Found</h3>
            <p className="text-background/60 max-w-xs font-mono text-sm">A centralized hub to report and recover lost items on campus.</p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-sans font-bold text-accent">Navigation</span>
            <a href="#hero" className="text-background/80 hover:text-accent transition-colors text-sm">Home</a>
            <a href="#features" className="text-background/80 hover:text-accent transition-colors text-sm">Report Item</a>
            <a href="#protocol" className="text-background/80 hover:text-accent transition-colors text-sm">Browse Directory</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-sans font-bold text-accent">Status</span>
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
              <span className="font-mono text-sm">System Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function Shuffler() {
  const [cards, setCards] = useState(['Details', 'Location', 'Images']);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newArr = [...prev];
        const last = newArr.pop();
        newArr.unshift(last);
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {cards.map((card, i) => {
        const isFront = i === 0;
        
        return (
          <div 
            key={card}
            className={`absolute w-48 h-32 bg-primary rounded-2xl flex items-center justify-center text-accent font-sans font-bold transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
            style={{
              transform: \`translateY(\${i * 15}px) scale(\${1 - i * 0.1})\`,
              zIndex: 10 - i,
              opacity: 1 - i * 0.3,
              boxShadow: isFront ? '0 20px 40px rgba(0,0,0,0.2)' : 'none'
            }}
          >
            {card}
          </div>
        )
      })}
    </div>
  )
}

function Typewriter({ text }) {
  const [disp, setDisp] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisp(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="mt-8 whitespace-pre-wrap font-mono text-xs text-accent/80">
      {disp}<span className="animate-pulse bg-accent w-2 h-4 inline-block align-middle ml-1"></span>
    </div>
  )
}

function Scheduler() {
  const days = ['S','M','T','W','T','F','S'];
  const cursorRef = useRef();
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      tl.to(cursorRef.current, { x: 80, y: 40, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 })
        .to(".day-cell-3", { backgroundColor: "#C9A84C", color: "#0D0D12", duration: 0.2 }, "-=0.1")
        .to(cursorRef.current, { x: 150, y: 120, duration: 1, ease: "power2.inOut" }, "+=0.5")
        .to(cursorRef.current, { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 })
        .to(".save-btn", { backgroundColor: "#C9A84C", color: "#0D0D12", duration: 0.2 }, "-=0.1")
        .to(cursorRef.current, { opacity: 0, duration: 0.3 }, "+=0.5")
        .set(cursorRef.current, { x: 0, y: 0, opacity: 1 })
        .set(".day-cell-3", { backgroundColor: "transparent", color: "#2A2A35" })
        .set(".save-btn", { backgroundColor: "transparent", color: "#2A2A35" });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full h-full p-2">
      <div className="grid grid-cols-7 gap-1 mb-6">
        {days.map((d, i) => (
          <div key={i} className={\`day-cell-\${i} flex items-center justify-center aspect-square text-xs font-mono font-bold rounded-md transition-colors\`}>
            {d}
          </div>
        ))}
      </div>
      <div className="flex justify-end">
         <div className="save-btn border border-primary/20 px-4 py-1 rounded-full text-xs font-bold transition-colors">Verify</div>
      </div>
      
      {/* SVG Cursor */}
      <svg ref={cursorRef} className="absolute top-0 left-0 w-6 h-6 z-10 drop-shadow-lg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.5 3.21V20.8C5.5 21.46 6.3 21.8 6.77 21.33L11.5 16.6H17.5C18.05 16.6 18.5 16.15 18.5 15.6V14.5L5.5 3.21Z" fill="#0D0D12"/>
      </svg>
    </div>
  )
}

function ProtocolCard({ step, title, desc, visual }) {
  return (
    <div className="protocol-card h-[100dvh] w-full flex items-center justify-center p-8 bg-background relative z-10" style={{ transformOrigin: "center top" }}>
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-accent text-xl">[{step}]</span>
          <h2 className="font-sans font-bold text-5xl md:text-6xl text-primary">{title}</h2>
          <p className="font-sans text-xl text-slate">{desc}</p>
        </div>
        <div className="h-[400px] w-full bg-primary rounded-[3rem] overflow-hidden flex items-center justify-center p-12">
          {visual}
        </div>
      </div>
    </div>
  );
}

function DoubleHelix() {
  const ref = useRef();
  useEffect(() => {
    gsap.to(ref.current, { rotation: 360, duration: 20, repeat: -1, ease: "linear" });
  }, []);
  return (
    <div ref={ref} className="w-full h-full relative">
      <svg viewBox="0 0 100 100" className="w-full h-full stroke-accent" fill="none" strokeWidth="2">
        <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
        <circle cx="50" cy="50" r="30" />
        <path d="M50 20 L50 80 M20 50 L80 50" strokeOpacity="0.5" />
      </svg>
    </div>
  )
}

function LaserScan() {
  const ref = useRef();
  useEffect(() => {
    gsap.to(ref.current, { y: 250, duration: 2, repeat: -1, yoyo: true, ease: "power1.inOut" });
  }, []);
  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
      <div className="grid grid-cols-10 grid-rows-10 gap-2 w-64 h-64 opacity-20">
        {[...Array(100)].map((_, i) => (
          <div key={i} className="bg-accent rounded-full"></div>
        ))}
      </div>
      <div ref={ref} className="absolute top-8 left-0 w-full h-[2px] bg-accent shadow-[0_0_15px_#C9A84C]"></div>
    </div>
  )
}

function Waveform() {
  const ref = useRef();
  useEffect(() => {
    gsap.to(ref.current, { strokeDashoffset: 0, duration: 2, repeat: -1, ease: "power1.inOut", yoyo: true });
  }, []);
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 100" className="w-full h-32 stroke-accent" fill="none" strokeWidth="4" strokeLinecap="round">
        <path ref={ref} d="M10 50 L40 50 L60 20 L80 80 L100 20 L120 80 L140 50 L190 50" strokeDasharray="400" strokeDashoffset="400" />
      </svg>
    </div>
  )
}
