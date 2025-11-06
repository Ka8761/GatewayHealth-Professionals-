import React from "react";
import Image from "next/image";
import heroimage from '@/app/public/hero-image.png'
import "./HeroSection.css"; 

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-left">
        {/* <p style={{marginBottom:'-5px', marginTop:'20px'}}>Connecting People, Power & Progress.</p> */}
        <h1 className="tagline">
          Trusted in Healthcare, Logistics, Global Trade & Smart Technologies.
        </h1>

        <p className="description">
          A dynamic, multi-sector company providing expert services in healthcare staffing, logistics, consulting, and international trade. 
          From supplying skilled healthcare professionals to NHS and private hospitals, to delivering high-quality smart technologies and renewable energy solutions, 
          we bridge industries with integrity, innovation, and excellence.
        </p>

        <button className="cta-button">Get Started</button>

       <div className="stats">
  <div className="usage">
    <h2>75.2%</h2>
    <p>Average Daily Usage</p>
  </div>

  <div className="divider"></div>

  <div className="users">
    <h2>500+</h2>
    <p>Users</p>
  </div>
</div>


        <div className="ratings">
          ⭐⭐⭐⭐⭐ <span>Rated 4.9/5</span>
        </div>
      </div>

      <div className="hero-right">
        <Image
          src={heroimage}
          alt="Gateways Solutions"
          width={500}
          height={500}
          className="hero-image"
        />
      </div>
    </section>
  );
}
