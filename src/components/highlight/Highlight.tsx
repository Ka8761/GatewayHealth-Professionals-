"use client";
import React, { useEffect } from "react";
import { Stethoscope, Truck, Briefcase, Package, Zap } from "lucide-react";
import "./Highlight.css";

const highlights = [
  { Icon: Stethoscope, title: "Healthcare Recruitment (NHS & Private Sector)", text: "Connecting qualified healthcare professionals to hospitals and clinics for reliable patient care." },
  { Icon: Truck, title: "Logistics & Freight Services", text: "Efficient transport and freight solutions ensuring timely and secure delivery across routes." },
  { Icon: Briefcase, title: "Business Consulting", text: "Strategic guidance to help organizations scale, optimise operations and enter new markets." },
  { Icon: Package, title: "Import & Export of General Goods", text: "End-to-end support for sourcing, customs, and global distribution of everyday products." },
  { Icon: Zap, title: "Smart Technologies & Renewable Energy", text: "Implementing smart systems and sustainable energy solutions for modern infrastructure." },
];

export default function QuickHighlights() {
  useEffect(() => {
    const cards = document.querySelectorAll(".qh-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="qh-section" aria-labelledby="qh-title">
      <h2 id="qh-title" className="qh-title">Quick Highlights</h2>

      <div className="qh-grid">
        {highlights.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <article className="qh-card fade" key={idx}>
              <div className="qh-icon-wrap" aria-hidden>
                <Icon size={36} strokeWidth={1.5} />
              </div>
              <h3 className="qh-card-title">{item.title}</h3>
              <p className="qh-card-text">{item.text}</p>
            </article>
          );
        })}
      </div>

      <div className="qh-cta-wrap">
        <button className="qh-cta">Explore Our Products</button>
      </div>
    </section>
  );
}
