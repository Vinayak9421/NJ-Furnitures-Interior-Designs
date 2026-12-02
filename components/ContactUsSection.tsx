"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  Clock,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  GOOGLE_FORM_CONFIG,
  isGoogleFormConfigured,
} from "@/data/googleFormConfig";

export const ContactUsSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [interest, setInterest] = useState("Custom Furniture");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !location.trim()) {
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      if (isGoogleFormConfigured()) {
        const params = new URLSearchParams();
        const { entries } = GOOGLE_FORM_CONFIG;

        if (entries.name) params.append(entries.name, name.trim());
        if (entries.email) params.append(entries.email, email.trim());
        if (entries.phone) params.append(entries.phone, phone.trim());
        if (entries.location) params.append(entries.location, location.trim());
        if (entries.interest) params.append(entries.interest, interest);
        if (entries.notes && notes.trim()) params.append(entries.notes, notes.trim());

        await fetch(GOOGLE_FORM_CONFIG.formActionUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        });
      }

      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.7 },
          colors: ["#C8A97E", "#8C6223", "#F6E29C", "#5A4332"],
        });
      } catch {
        // ignore if confetti fails
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Unable to send inquiry right now. Please check your internet connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
    setNotes("");
    setErrorMsg(null);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 w-full px-4 sm:px-6 lg:px-16 py-12 lg:py-18 bg-[#f4efe6] border-t border-[#b9b2a2]/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto bg-[#faf9f6] rounded-2xl sm:rounded-3xl border border-[#c8a97e]/45 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Warm Editorial Consultation Overview */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-12 flex flex-col justify-between bg-gradient-to-br from-[#faf9f6] via-[#f5efe4] to-[#ede3d2] border-b lg:border-b-0 lg:border-r border-[#c8a97e]/30">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#e7dfce] border border-[#c8a97e]/50 mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#8c6223]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5a4332]">
                  Personalised Consultation
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary mb-4 leading-tight">
                Let&apos;s Craft Your{" "}
                <span className="text-[#8c6223]">Dream Space</span>
              </h2>

              <p className="font-sans text-sm text-secondary leading-relaxed mb-8">
                Whether you are customising a handcrafted sofa, planning a turnkey modular kitchen and wardrobe renovation, or reserving a readymade sacred Mandir &mdash; share your details and our workshop team will connect with you.
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#faf9f6]/85 border border-[#c8a97e]/35 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
                      Fast Workshop Callback
                    </h3>
                    <p className="text-xs text-secondary mt-0.5">
                      Direct quote, fabric swatches, and site measurement scheduling within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#faf9f6]/85 border border-[#c8a97e]/35 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#8c6223] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary">
                      100% Customised to Your Home
                    </h3>
                    <p className="text-xs text-secondary mt-0.5">
                      Every furniture &amp; interior piece built to your exact room dimensions and preference.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#c8a97e]/30 text-xs text-secondary">
              <span className="font-semibold text-[#5a4332] block">
                NJ Furniture &bull; Custom Living &amp; Turnkey Interiors
              </span>
              <span>Factory-direct craftsmanship &bull; White-glove delivery &amp; setup</span>
            </div>
          </div>

          {/* Right Column: Contact Form (Name, Email, Phone Number, Location, Choice) */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center border border-emerald-300">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2 max-w-md">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8c6223]">
                    Inquiry Received
                  </span>
                  <h3 className="font-outfit text-2xl sm:text-3xl font-bold text-primary">
                    Thank You, {name}!
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed">
                    Our design specialist will reach out to you shortly at{" "}
                    <span className="font-semibold text-primary">{phone}</span> and{" "}
                    <span className="font-semibold text-primary">{email}</span> regarding your{" "}
                    <span className="font-semibold text-[#5a4332]">{interest}</span> requirement in{" "}
                    <span className="font-semibold text-primary">{location}</span>.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-7 py-3 rounded-full bg-[#e7dfce] hover:bg-[#d8be98] text-[#3d2817] font-sans text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8c6223] block mb-1">
                    Contact Us
                  </span>
                  <h3 className="font-outfit text-2xl font-bold uppercase tracking-tight text-primary">
                    Request a Personalised Quote
                  </h3>
                </div>

                {/* Interest Selector */}
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-2">
                    What are you looking for?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Custom Furniture",
                      "Full Home Interiors",
                      "Readymade Mandir",
                      "Modular Kitchen & Wardrobe",
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInterest(opt)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                          interest === opt
                            ? "bg-[#3d2817] text-white border-[#3d2817] shadow-xs"
                            : "bg-[#f4f3f0] text-secondary border-[#b9b2a2]/40 hover:border-[#8c6223]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1.5"
                    >
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#f4f3f0] border border-[#b9b2a2]/45 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-[#8c6223] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1.5"
                    >
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#f4f3f0] border border-[#b9b2a2]/45 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-[#8c6223] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#f4f3f0] border border-[#b9b2a2]/45 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-[#8c6223] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1.5"
                    >
                      Location / City *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Mumbai, Thane, Pune"
                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#f4f3f0] border border-[#b9b2a2]/45 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-[#8c6223] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="contact-notes"
                    className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1.5"
                  >
                    Custom Requirements (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred dimensions, room type, fabric colour, or renovation timeline..."
                    className="w-full p-3.5 rounded-xl bg-[#f4f3f0] border border-[#b9b2a2]/45 text-sm text-primary placeholder:text-secondary/70 focus:outline-none focus:border-[#8c6223] focus:bg-white transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="golden-shiny-box shiny-sheen w-full py-4 px-6 rounded-full text-[#1b1206] font-sans text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] flex items-center justify-center gap-2.5 shadow-lg cursor-pointer transition-transform hover:scale-[1.01] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Contact Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
