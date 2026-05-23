import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray(".footer-section");

      gsap.from(".footer-title", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-title",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      sections.forEach((section) => {
        gsap.from(section.children, {
          y: 25,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="bg-[#0a0a0b] py-20 rounded-t-4xl text-gray-400 px-6 md:px-20 border-t border-gray-900 relative overflow-hidden"
    >
      {/* Background neon blur */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/5 rounded-full filter blur-[80px] pointer-events-none" />

      <h2 className="footer-title text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
        MacBook Pro M4
      </h2>

      <div className="mt-12 grid gap-10 md:grid-cols-3 max-w-5xl">
        
        {/* Explore */}
        <div className="footer-section space-y-3">
          <p className="text-indigo-400 font-semibold uppercase tracking-wider text-xs">Explore Mac</p>
          <ul className="space-y-2 font-medium text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition">Explore All Mac</li>
            <li className="hover:text-white cursor-pointer transition">MacBook Air</li>
            <li className="hover:text-white cursor-pointer transition">MacBook Pro</li>
            <li className="hover:text-white cursor-pointer transition">iMac</li>
            <li className="hover:text-white cursor-pointer transition">Mac mini</li>
            <li className="hover:text-white cursor-pointer transition">Mac Studio</li>
            <li className="hover:text-white cursor-pointer transition">Mac Pro</li>
            <li className="hover:text-white cursor-pointer transition">Displays</li>
            <li className="hover:text-white cursor-pointer transition">Compare Mac</li>
            <li className="hover:text-white cursor-pointer transition">Switch from PC to Mac</li>
          </ul>
        </div>

        {/* Shop */}
        <div className="footer-section space-y-3">
          <p className="text-indigo-400 font-semibold uppercase tracking-wider text-xs">Shop Mac</p>
          <ul className="space-y-2 font-medium text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition">Shop</li>
            <li className="hover:text-white cursor-pointer transition">Mac Accessories</li>
            <li className="hover:text-white cursor-pointer transition">Ways to Buy</li>
            <li className="hover:text-white cursor-pointer transition">Personal Setup</li>
          </ul>
        </div>

        {/* More */}
        <div className="footer-section space-y-3">
          <p className="text-indigo-400 font-semibold uppercase tracking-wider text-xs">More from Mac</p>
          <ul className="space-y-2 font-medium text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer transition">Mac Support</li>
            <li className="hover:text-white cursor-pointer transition">AppleCare</li>
            <li className="hover:text-white cursor-pointer transition">macOS Tahoe</li>
            <li className="hover:text-white cursor-pointer transition">Apple Intelligence</li>
            <li className="hover:text-white cursor-pointer transition">Apps by Apple</li>
            <li className="hover:text-white cursor-pointer transition">Apple Creator Studio</li>
            <li className="hover:text-white cursor-pointer transition">Better with iPhone</li>
            <li className="hover:text-white cursor-pointer transition">iCloud+</li>
            <li className="hover:text-white cursor-pointer transition">Mac for Business</li>
            <li className="hover:text-white cursor-pointer transition">Education</li>
          </ul>
        </div>

      </div>

      {/* VIBE CODING ELITE SIGNATURE */}
      <div className="mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p className="text-gray-600">Copyright © 2026 Apple Inc. Todos os direitos reservados.</p>
        
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-gray-400 font-medium">
            Feito por <span className="text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text font-bold glow-text-blue">Nate Aix</span> do projeto <span className="text-white font-semibold">Vibe Coding Elite</span>.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;