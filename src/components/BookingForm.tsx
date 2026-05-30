/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Phone, MapPin, Check, Sparkles, CheckCircle2 } from 'lucide-react';

interface BookingFormProps {
  preselectedBhk: string;
}

export default function BookingForm({ preselectedBhk }: BookingFormProps) {
  // Form fields state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [bhk, setBhk] = useState("Not Sure");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");
  const [occasion, setOccasion] = useState("");
  const [requests, setRequests] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Sync with user preselected BHK triggers
  useEffect(() => {
    if (preselectedBhk) {
      setBhk(preselectedBhk);
    }
  }, [preselectedBhk]);

  const handleBhkChange = (value: string) => {
    setBhk(value);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Simple validation
    if (!fullName.trim() || !phone.trim() || !checkIn || !checkOut || !guests) {
      setFormError("Please fill out all required fields (*).");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury booking pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setBhk("Not Sure");
    setCheckIn("");
    setCheckOut("");
    setGuests("");
    setOccasion("");
    setRequests("");
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="bg-ivory py-24 md:py-32 border-b border-forest/10 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Left Column - Dynamic Form Booking */}
          <div className="lg:col-span-7" id="booking-form-left-col">
            <div className="text-left mb-10">
              <h2 className="font-headings font-bold text-3xl md:text-4xl text-forest mb-3">
                Plan your stay
              </h2>
              <p className="font-sans text-stone text-base md:text-[17px]">
                Tell us about your group and we'll get back within 2 hours with available dates and rates.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-6 text-left"
                  id="enquiry-form"
                >
                  {formError && (
                    <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-4 font-sans text-sm font-semibold">
                      {formError}
                    </div>
                  )}

                  {/* Horizontal Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Rajesh Kumar"
                        required
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., +91 98765 43210"
                        required
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email Address */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., rajesh@company.com"
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>

                    {/* Guests Capacity count */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Number of Guests *
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="40"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        placeholder="Number of adults + kids"
                        required
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>
                  </div>

                  {/* Villa Type Radio Pills */}
                  <div className="flex flex-col gap-2.5">
                    <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                      Villa Preferred *
                    </label>
                    <div className="flex flex-wrap gap-2.5" id="bhk-radio-container">
                      {["4 BHK", "5 BHK", "6 BHK", "Not Sure"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleBhkChange(option)}
                          className={`flex-grow sm:flex-grow-0 font-sans font-semibold text-xs tracking-wider uppercase px-5 py-3 rounded-lg border transition-all duration-300 ${
                            bhk === option
                              ? 'bg-gold text-white border-gold shadow-md'
                              : 'bg-[#06110c] text-white border-white/10 hover:border-gold-light/40'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date Picker row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Check-in date *
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                        Check-out date *
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                      />
                    </div>
                  </div>

                  {/* Occasion dropdown */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                      Celebration Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                    >
                      <option value="">Select Occasion (Optional)</option>
                      <option value="Birthday">🎂 Birthday Celebration</option>
                      <option value="Anniversary">💑 Anniversary & Romance</option>
                      <option value="Family Trip">👨‍👩‍👧 Family Trip</option>
                      <option value="Corporate">💼 Corporate Retreat & Offsite</option>
                      <option value="Other">🥂 Friend Gathering / Other</option>
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div className="flex flex-col gap-2">
                    <label className="font-sans font-medium text-xs text-forest uppercase tracking-widest">
                      Special Requests
                    </label>
                    <textarea
                      rows={4}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      placeholder="e.g., BBQ setup, early check-in, pure veg chef request, floral decoration..."
                      className="border border-white/10 rounded-lg p-3.5 bg-[#06110c] font-sans text-sm text-white outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-light text-white font-sans font-semibold text-sm tracking-[0.06em] uppercase py-4.5 rounded-[4px] shadow-md hover:shadow-xl transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                    id="btn-send-enquiry"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Checking Date Availability...</span>
                    ) : (
                      <>
                        <span>Send Enquiry &rarr;</span>
                      </>
                    )}
                  </button>

                  {/* Privacy note */}
                  <div className="text-center">
                    <p className="font-sans text-xs text-stone/80 flex items-center justify-center gap-1.5">
                      <span>🔒</span> Your details are safe with us. We'll never spam you.
                    </p>
                  </div>
                </motion.form>
              ) : (
                /* Successful Submission screen */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-mist text-white rounded-2xl p-10 shadow-2xl relative text-center border border-gold-light/20 flex flex-col items-center justify-center min-h-[500px]"
                  id="success-alert"
                >
                  <div className="w-20 h-20 rounded-full bg-gold/15 border border-gold/45 flex items-center justify-center text-gold mb-6 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <span className="font-sans text-xs tracking-[0.25em] text-gold-light uppercase font-semibold">
                    Enquiry Confirmed
                  </span>
                  
                  <h3 className="font-headings font-bold text-3xl text-white mt-3 mb-4">
                    Thank you, {fullName.split(" ")[0]}!
                  </h3>

                  <div className="space-y-4 max-w-md text-white/85 font-sans text-[15px] leading-relaxed mb-8">
                    <p>
                      We have received your enquiry for <strong className="text-gold-light">{bhk}</strong> {checkIn ? `from ${checkIn} to ${checkOut}` : 'stay'}.
                    </p>
                    <p>
                      Our villa host is currently validating dates and villa cleanliness schedules. You will receive custom quotes and booking links directly on WhatsApp or your phone (<strong className="text-white">{phone}</strong>) within 2 hours.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                    <a
                      href={`https://wa.me/918698342868?text=Hi%2C%20I%20just%20submitted%20an%20enquiry%20for%20Mrudu%20Villa%20Lonavala%20-%20Name%3A%20${encodeURIComponent(fullName)}%2C%20BHK%3A%20${encodeURIComponent(bhk)}`}
                      className="flex-1 bg-white hover:bg-[#0d2218] text-[#0d2218] hover:text-white font-sans font-semibold text-xs tracking-wider uppercase py-3.5 px-6 rounded-[4px] shadow-md transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-500 fill-current" />
                      <span>Speed up on WA</span>
                    </a>
                    
                    <button
                      onClick={resetForm}
                      className="flex-1 border border-white/20 hover:bg-white/5 text-white font-sans font-medium text-xs tracking-wider uppercase py-3.5 px-6 rounded-[4px] transition-colors"
                    >
                      New Enquiry
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Luxury Contact info box */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="booking-form-right-col">
            
            {/* Direct Contact Black/Forest container box */}
            <div className="bg-mist rounded-2xl p-10 md:p-12 text-white shadow-2xl relative border border-white/5 text-left mb-8 flex flex-col gap-8">
              <div>
                <h3 className="font-headings font-bold text-2xl text-white">
                  Reach us directly
                </h3>
                <div className="h-[1px] w-12 bg-gold-light mt-3" />
              </div>

              {/* Stacked contact choices */}
              <div className="space-y-8">
                {/* Whatsapp */}
                <div className="flex flex-col gap-3">
                  <span className="font-sans text-[11px] uppercase tracking-widest text-gold-light font-medium">
                    PREFERRED / QUICKEST
                  </span>
                  <a
                    href="https://wa.me/918698342868?text=Hi%2C%20I%20want%20to%20enquire%20about%20Mrudu%20Villa%20Lonavala"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-semibold py-4 px-6 rounded-lg shadow-md transition-all flex items-center justify-center gap-2.5 hover:scale-[1.02] active:scale-95"
                    id="whatsapp-direct-btn"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                {/* Call */}
                <div className="flex gap-4 items-start" id="call-direct-panel">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold-light">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-white/40 block">
                      CALL HOSTRY CHANNELS
                    </span>
                    <a href="tel:+918698342868" className="font-sans font-semibold text-xl text-gold-light hover:text-white transition-colors block mt-1">
                      +91 86983 42868
                    </a>
                    <span className="font-sans text-xs text-white/50 block mt-1">
                      Available 8 AM – 10 PM, 7 days
                    </span>
                  </div>
                </div>

                {/* Coordinate Address */}
                <div className="flex gap-4 items-start" id="address-direct-panel">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold-light">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-white/40 block">
                      OUR LOCATION
                    </span>
                    <p className="font-sans font-medium text-sm text-white/90 leading-relaxed block mt-1">
                      Malavali, Lonavala, Maharashtra 410405
                    </p>
                    <span className="font-sans text-xs text-white/60 block mt-1">
                      Near Kaivalyadham Ashram & Bhaja Caves
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick trust checklist box */}
            <div className="bg-cream rounded-2xl p-8 border border-forest/10 text-left">
              <h4 className="font-headings font-bold text-lg text-forest mb-5 flex items-center gap-2">
                <Sparkles className="w-4.5 h-4.5 text-gold" style={{ display: 'inline' }} />
                <span>Our Booking Standards</span>
              </h4>
              <ul className="space-y-3.5">
                {[
                  "Instant confirmation on WhatsApp",
                  "Flexible check-in: 12 PM · Check-out: 11 AM",
                  "Entire property is yours — no shared spaces",
                  "Refundable deposit structure"
                ].map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 font-sans text-[13.5px] text-charcoal/90 leading-tight">
                    <Check className="w-4 h-4 text-sage mt-0.5" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
