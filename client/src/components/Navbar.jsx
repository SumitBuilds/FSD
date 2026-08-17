import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (isHome) {
      const st = ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top",
        onEnter: () => gsap.to("#navbar", { backgroundColor: "rgba(250, 248, 245, 0.6)", backdropFilter: "blur(16px)", color: "#0D0D12", border: "1px solid rgba(0,0,0,0.1)" }),
        onLeaveBack: () => gsap.to("#navbar", { backgroundColor: "transparent", backdropFilter: "blur(0px)", color: "#FAF8F5", border: "1px solid transparent" }),
      });
      return () => st.kill();
    } else {
      // For other pages, keep it solid
      gsap.set("#navbar", { backgroundColor: "rgba(250, 248, 245, 0.9)", backdropFilter: "blur(16px)", color: "#0D0D12", border: "1px solid rgba(0,0,0,0.1)" });
    }
  }, [isHome]);

  return (
    <nav id="navbar" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 md:px-8 md:py-4 rounded-full flex items-center gap-4 md:gap-8 w-[90%] max-w-2xl justify-between md:justify-center transition-colors duration-300">
      <Link to="/" className="font-sans font-bold text-lg tracking-tight whitespace-nowrap">Lost & Found</Link>
      
      <div className="hidden md:flex gap-6 text-sm font-medium">
        {isHome ? (
          <>
            <a href="#features" className="hover:-translate-y-[1px] transition-transform">Features</a>
            <a href="#protocol" className="hover:-translate-y-[1px] transition-transform">Protocol</a>
          </>
        ) : null}
        <Link to="/directory" className="hover:-translate-y-[1px] transition-transform">Directory</Link>
      </div>
      
      <Link to="/report" className="magnetic-btn bg-accent text-primary px-4 py-2 md:px-5 md:py-2 rounded-full font-semibold text-xs md:text-sm whitespace-nowrap">
        <span className="relative z-10">Report Item</span>
      </Link>
    </nav>
  );
}
