"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationSection from "@/components/DestinationSection";
import ThoughtfullyChosen from "@/components/ThoughtfullyChosen";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { MessageSquare, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/constants/contact";

export default function HomeClient() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedResortSlug, setSelectedResortSlug] = useState<string | undefined>(undefined);

  const handleOpenBooking = (resortSlug?: string) => {
    setSelectedResortSlug(resortSlug);
    setBookingModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1d2b1f] selection:bg-[#c29053] selection:text-white">
      {/* Refined Navigation Bar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* 1. Hero Section matching reference image */}
      <Hero />

      {/* 2 & 3. Destination Selection Section (Ooty, Coorg, Wayanad) & Existing Property Integration */}
      <DestinationSection onOpenBooking={handleOpenBooking} />

      {/* Value Proposition matching reference image */}
      <ThoughtfullyChosen />

      {/* Direct Concierge Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] relative overflow-hidden">
        <div className="max-w-5xl mx-auto bg-[#1b2b1f] text-white p-8 sm:p-14 rounded-3xl shadow-2xl relative z-10 border border-white/10 text-center">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-medium text-white tracking-tight mb-4">
            Planning a Special Celebration or Family Trip?
          </h2>

          <p className="text-[#d0c9bc] text-xs sm:text-sm max-w-xl mx-auto mb-8 font-light leading-relaxed">
            From intimate gatherings to private celebrations and special events, we help bring your ideas to life with personalized arrangements tailored to your occasion.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl(
                "Hello Wildvill Stays! I would like to inquire about planning a private celebration or event."
              )}
              target="_blank"
              rel="noreferrer"
              className="group w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-[#1fa855] to-[#25D366] hover:from-[#1b964b] hover:to-[#20ba59] text-white border border-white/15 shadow-[0_12px_28px_-6px_rgba(37,211,102,0.5)] hover:shadow-[0_16px_34px_-6px_rgba(37,211,102,0.65)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 inline-flex items-center justify-center space-x-2.5"
            >
              <MessageSquare className="w-4 h-4 fill-white shrink-0" />
              <span>PLAN YOUR EVENT &ndash; WHATSAPP</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Unified Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultResortSlug={selectedResortSlug}
      />
    </main>
  );
}
