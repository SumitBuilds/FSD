import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  const containerRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* Hero */}
      <section id="hero" className="relative h-[100dvh] w-full flex flex-col justify-end p-6 md:p-16">
        <div className="absolute inset-0 z-0 bg-primary">
          <img src="/hero-bg.jpg" alt="Lost keys and student ID on college bench" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/20"></div>
        </div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="flex flex-col gap-2">
            <span className="hero-text font-sans font-bold text-4xl md:text-5xl text-background">Connection meets</span>
            <span className="hero-text font-drama italic text-6xl md:text-8xl text-background">Precision.</span>
          </h1>
          <p className="hero-text mt-6 text-background/80 text-base md:text-lg max-w-xl font-sans">
            A centralized hub to report and recover lost items on campus. Secure, verified, and real-time.
          </p>
          <div className="hero-text mt-8 flex flex-wrap gap-4">
            <Link to="/directory" className="magnetic-btn bg-accent text-primary px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg inline-flex items-center gap-2">
              <span className="relative z-10">Browse Directory</span>
              <Search className="relative z-10 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32 px-4 md:px-16 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h2 className="font-sans font-bold text-2xl md:text-3xl text-primary">Interactive Functional Artifacts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-6 md:p-8 shadow-2xl flex flex-col h-[350px] md:h-[400px]">
            <h3 className="font-sans font-bold text-xl mb-2">Quick Reporting</h3>
            <p className="text-sm text-slate mb-8">Instant multi-step item registration.</p>
            <div className="relative flex-1">
              <Shuffler />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-6 md:p-8 shadow-2xl flex flex-col h-[350px] md:h-[400px]">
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

          {/* Card 3 */}
          <div className="bg-background border border-primary/10 rounded-[2rem] p-6 md:p-8 shadow-2xl flex flex-col h-[350px] md:h-[400px]">
            <h3 className="font-sans font-bold text-xl mb-2">Secure Handover</h3>
            <p className="text-sm text-slate mb-8">Verified administrative pickup.</p>
            <div className="flex-1 bg-primary/5 rounded-xl p-4 flex flex-col">
              <Scheduler />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="relative py-24 md:py-32 px-4 md:px-16 bg-primary text-background overflow-hidden">
        <div className="absolute inset-0 opacity-40">                                                     
          <img src="/campus-bg.jpg" alt="VESIT College Campus" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-6 md:gap-8">
          <p className="philosophy-text font-sans text-lg md:text-xl text-background/60">Most campuses focus on: disorganized cardboard boxes.</p>
          <p className="philosophy-text font-drama italic text-4xl md:text-7xl leading-tight">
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

      {/* Footer */}
      <footer className="bg-primary text-background rounded-t-[3rem] md:rounded-t-[4rem] px-6 py-12 md:px-16 md:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-sans font-bold text-2xl mb-4">Lost & Found</h3>
            <p className="text-background/60 max-w-xs font-mono text-sm">A centralized hub to report and recover lost items on campus.</p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-sans font-bold text-accent">Navigation</span>
            <Link to="/" className="text-background/80 hover:text-accent transition-colors text-sm">Home</Link>
            <Link to="/report" className="text-background/80 hover:text-accent transition-colors text-sm">Report Item</Link>
            <Link to="/directory" className="text-background/80 hover:text-accent transition-colors text-sm">Browse Directory</Link>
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
            className={`absolute w-40 md:w-48 h-24 md:h-32 bg-primary rounded-2xl flex items-center justify-center text-accent font-sans font-bold transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
            style={{
              transform: `translateY(${i * 15}px) scale(${1 - i * 0.1})`,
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
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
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
          <div key={i} className={`day-cell-${i} flex items-center justify-center aspect-square text-xs font-mono font-bold rounded-md transition-colors`}>
            {d}
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <div className="save-btn border border-primary/20 px-4 py-1 rounded-full text-xs font-bold transition-colors">Verify</div>
      </div>

      <svg ref={cursorRef} className="absolute top-0 left-0 w-6 h-6 z-10 drop-shadow-lg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.5 3.21V20.8C5.5 21.46 6.3 21.8 6.77 21.33L11.5 16.6H17.5C18.05 16.6 18.5 16.15 18.5 15.6V14.5L5.5 3.21Z" fill="#0D0D12" />
      </svg>
    </div>
  )
}

function ProtocolCard({ step, title, desc, visual }) {
  return (
    <div className="protocol-card h-[100dvh] w-full flex items-center justify-center p-6 md:p-8 bg-background relative z-10" style={{ transformOrigin: "center top" }}>
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className="flex flex-col gap-4 md:gap-6">
          <span className="font-mono text-accent text-lg md:text-xl">[{step}]</span>
          <h2 className="font-sans font-bold text-4xl md:text-6xl text-primary">{title}</h2>
          <p className="font-sans text-lg md:text-xl text-slate">{desc}</p>
        </div>
        <div className="h-[250px] md:h-[400px] w-full bg-primary rounded-[2rem] md:rounded-[3rem] overflow-hidden flex items-center justify-center p-8 md:p-12">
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
