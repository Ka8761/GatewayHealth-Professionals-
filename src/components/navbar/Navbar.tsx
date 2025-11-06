"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import logocolored from '@/app/public/logocolored.png'
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [colorStage, setColorStage] = useState(0); // 0 = top, 1 = mid, 2 = deep scroll

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      if (scrollY < vh) {
        setColorStage(0);
      } else if (scrollY >= vh && scrollY < vh * 2) {
        setColorStage(1);
      } else {
        setColorStage(2);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar stage-${colorStage}`}>
      {/* Logo */}
      <div className="navbar-logo">
             <Image
                  src={logocolored}
                  alt="Gateways Solutions"
                  width={40}
                  height={40}
                  className="hero-image"
                />
      </div>

      {/* My Menu Links */}
      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li><Link href="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link href="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link href="/services" onClick={() => setMenuOpen(false)}>Services</Link></li>
        <li><Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>

      {/* Mobile Menu Toggle */}
      <button
        className="navbar-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}
