"use client";
import React from "react";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-col">
          <h3 className="footer-title">Gateways Solutions</h3>
          <p className="footer-sub">
            Trading as <strong>Gateways Healthcare Professionals LTD</strong>
          </p>
          <p className="footer-desc">
            Connecting People, Power & Progress through trusted services in healthcare,
            logistics, and smart technologies.
          </p>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <p><Mail size={16} /> info@gatewayssolutions.com</p>
          <p><Phone size={16} /> +44 (0)XXX XXX XXXX</p>
          <p><MapPin size={16} /> [Insert full UK office address]</p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Pages</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Services</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-col">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Gateways Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
}
