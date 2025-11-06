"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import contactimage from '@/app/public/contactus.png'
import "./ContactSection.css";

export default function ContactSection() {
  // Define the shape of your form state
  const [form, setForm] = useState<{ email: string; message: string }>({
    email: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Message submitted! (You can connect this to an API or email service.)");
    setForm({ email: "", message: "" });
  };

  return (
     <div className="contactUs">
         {/* <Image
          src={contactimage}
          alt="Gateways Solutions"
          width={300}
          height={300}
          className="contact-image"
        /> */}
    <section className="contact-section">
      <h2>Contact Us</h2>
      <p className="contact-subtext">
        Have a question or want to learn more?<br/>We’d love to hear from you.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Contact Us</button>
      </form>
    </section>
    </div>
  );
}
