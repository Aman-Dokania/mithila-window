"use client";

import type { FormEvent } from "react";

export function ContactRequestForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      `Hello Mithila Window, I'm ${formData.get("name")}.`,
      `Phone: +91 ${formData.get("phone")}`,
      `Email: ${formData.get("email")}`,
      `Interested in: ${formData.get("service")}`,
      `Project details: ${formData.get("message") || "Not provided"}`,
      `Preferred visit date: ${formData.get("preferredDate") || "Not specified"}`,
      `Preferred time: ${formData.get("preferredTime") || "Flexible"}`,
    ].join("\n");
    window.open(`https://wa.me/919334190113?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="quote-form contact-form" onSubmit={handleSubmit}>
      <label>Name<input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>
      <label>Phone number<div className="phone-number-field"><span>+91</span><input type="tel" name="phone" placeholder="98765 43210" autoComplete="tel-national" inputMode="tel" required /></div></label>
      <label>Email address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
      <label>What are you looking for?
        <select name="service" defaultValue="" required>
          <option value="" disabled>Select a service</option>
          <option>uPVC windows and doors</option>
          <option>Sliding systems</option>
          <option>Invisible grills</option>
          <option>Mesh sliding systems</option>
          <option>Toughened glass</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Tell us about the project<textarea name="message" placeholder="A few words about your space..." rows={3} /></label>
      <div className="appointment-fields">
        <label>Preferred visit date<input type="date" name="preferredDate" /></label>
        <label>Preferred time
          <select name="preferredTime" defaultValue="">
            <option value="">Flexible</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </label>
      </div>
      <button className="button button-accent" type="submit">Continue in WhatsApp <span>↗</span></button>
      <p className="form-help">WhatsApp opens with your details filled in. Press Send there to deliver your request.</p>
    </form>
  );
}