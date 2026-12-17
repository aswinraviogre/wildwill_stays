"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  X,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Minus,
  Plus,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles
} from "lucide-react";
import { RESORTS_DATA } from "@/data/resortsData";
import { buildWhatsAppUrl } from "@/constants/contact";

interface BookingModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  defaultResortSlug?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];

function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getTodayKey(): string {
  const now = new Date();
  return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatDisplayDate(dateKey: string): string {
  if (!dateKey) return "";
  const [y, m, d] = dateKey.split("-").map(Number);
  return `${d} ${SHORT_MONTHS[m - 1]} ${y}`;
}

function calculateNights(startKey: string, endKey: string): number {
  if (!startKey || !endKey) return 0;
  const [y1, m1, d1] = startKey.split("-").map(Number);
  const [y2, m2, d2] = endKey.split("-").map(Number);
  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);
  return Math.max(0, Math.round((utc2 - utc1) / 86400000));
}

interface CounterFieldProps {
  label: string;
  sublabel?: string;
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

function CounterField({
  label,
  sublabel,
  value,
  onDecrement,
  onIncrement
}: CounterFieldProps) {
  const isActive = value > 0;

  return (
    <div
      className={`flex items-center justify-between sm:flex-col sm:items-stretch sm:justify-between gap-3 p-3.5 rounded-2xl border transition-all duration-200 ${
        isActive
          ? "bg-white border-[#c29053]/60 shadow-sm"
          : "bg-white/90 border-[#E8E2D5] shadow-xs hover:border-[#d5cbb8]"
      }`}
    >
      <div className="min-w-0">
        <div className="text-xs sm:text-sm font-semibold text-[#1d2b1f] leading-tight">
          {label}
        </div>
        {sublabel && (
          <div className="text-[11px] text-[#737a71] mt-0.5">{sublabel}</div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2.5 sm:pt-1">
        <button
          type="button"
          onClick={onDecrement}
          disabled={value <= 0}
          aria-label={`Decrease ${label}`}
          className="w-8 h-8 rounded-full border border-[#E8E2D5] bg-[#FAF7F2] text-[#1d2b1f] flex items-center justify-center transition-all duration-150 hover:border-[#c29053] hover:bg-[#f2ece1] active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:border-[#E8E2D5] disabled:hover:bg-[#FAF7F2] cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <span
          className={`min-w-[1.5rem] text-center text-sm font-semibold tabular-nums transition-colors duration-150 ${
            isActive ? "text-[#1d2b1f]" : "text-[#737a71]"
          }`}
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={onIncrement}
          aria-label={`Increase ${label}`}
          className="w-8 h-8 rounded-full border border-[#1b2b1f] bg-[#1b2b1f] text-white flex items-center justify-center transition-all duration-150 hover:bg-[#2a3f2e] hover:border-[#c29053] active:scale-90 cursor-pointer shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function BookingModal({
  isOpen: propIsOpen,
  onClose,
  defaultResortSlug
}: BookingModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [globalOpenCount, setGlobalOpenCount] = useState(0);
  const [globalDefaultSlug, setGlobalDefaultSlug] = useState<string | undefined>(undefined);

  const todayKey = getTodayKey();
  const initialNow = new Date();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [hoverDate, setHoverDate] = useState("");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialNow.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialNow.getMonth());

  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);

  const [statusState, setStatusState] = useState<{
    key: string;
    error: string | null;
    submitted: boolean;
  }>({ key: "", error: null, submitted: false });

  const isOpen = propIsOpen !== undefined ? propIsOpen : internalOpen;
  const activeDefaultSlug = propIsOpen !== undefined ? defaultResortSlug : globalDefaultSlug;
  const sessionKey = `${propIsOpen !== undefined ? `prop:${propIsOpen}` : `global:${globalOpenCount}`}:${activeDefaultSlug ?? ""}`;

  const validationError = statusState.key === sessionKey ? statusState.error : null;
  const isSubmitted = statusState.key === sessionKey ? statusState.submitted : false;

  const setValidationError = (error: string | null) => {
    setStatusState({ key: sessionKey, error, submitted: false });
  };

  const setIsSubmitted = (submitted: boolean) => {
    setStatusState({ key: sessionKey, error: null, submitted });
  };

  const selectedResort = useMemo(() => {
    if (activeDefaultSlug) {
      const matched = RESORTS_DATA.find((r) => r.slug === activeDefaultSlug);
      if (matched) return matched;
    }
    return RESORTS_DATA[0];
  }, [activeDefaultSlug]);

  // Listen for global custom events
  useEffect(() => {
    const handleGlobalOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ resortSlug?: string }>;
      setGlobalDefaultSlug(customEvent.detail?.resortSlug);
      setGlobalOpenCount((c) => c + 1);
      setInternalOpen(true);
    };

    window.addEventListener("open-booking-modal", handleGlobalOpen);
    return () => window.removeEventListener("open-booking-modal", handleGlobalOpen);
  }, []);

  // Lock body scroll and support Escape key while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInternalOpen(false);
        setCalendarOpen(false);
        setHoverDate("");
        setStatusState({ key: "", error: null, submitted: false });
        if (onClose) onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCloseModal = () => {
    setInternalOpen(false);
    setCalendarOpen(false);
    setHoverDate("");
    setStatusState({ key: "", error: null, submitted: false });
    if (onClose) onClose();
  };

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const isCurrentMonth =
    viewYear === initialNow.getFullYear() && viewMonth === initialNow.getMonth();

  const goToPrevMonth = () => {
    if (isCurrentMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDateClick = (dateKey: string) => {
    if (dateKey < todayKey) return;

    if (validationError) {
      setValidationError(null);
    }

    // Starting a new selection when none exists or a full range is already picked
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(dateKey);
      setCheckOut("");
      setHoverDate("");
      return;
    }

    // Prevent check-out earlier than or equal to check-in
    if (dateKey <= checkIn) return;

    setCheckOut(dateKey);
    setHoverDate("");
  };

  const handleClearDates = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCheckIn("");
    setCheckOut("");
    setHoverDate("");
    if (validationError) setValidationError(null);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      setCalendarOpen(true);
      setValidationError("Please select your check-in and check-out dates.");
      return;
    }

    if (checkOut <= checkIn) {
      setCalendarOpen(true);
      setValidationError("Check-out date must be later than check-in date.");
      return;
    }

    if (adults < 1) {
      setValidationError("Please add at least 1 adult guest.");
      return;
    }

    setValidationError(null);

    const resortDisplayName = selectedResort.name.replace(/^Wildvill\s+/i, "");
    const nightsLabel = `${nights} ${nights === 1 ? "Night" : "Nights"}`;

    const message = `✨ *Wildvill Stays Reservation Enquiry* ✨
--------------------------------
• *Selected Retreat:* ${resortDisplayName} (${selectedResort.badge})
• *Starting Rate:* From ${selectedResort.startingPrice} / night
• *Check-in:* ${formatDisplayDate(checkIn)}
• *Check-out:* ${formatDisplayDate(checkOut)} (${nightsLabel})
• *Adults (12+ yrs):* ${adults}
• *Children (0–11 yrs):* ${children}
• *Pets:* ${pets}
--------------------------------
Please share availability and direct booking details for these dates.`;

    const whatsappUrl = buildWhatsAppUrl(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsSubmitted(true);
  };

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (string | null)[] = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push(toDateKey(viewYear, viewMonth, d));
    }
    return cells;
  }, [viewYear, viewMonth]);

  if (!isOpen) return null;

  const isSelectingCheckOut = Boolean(checkIn && !checkOut);
  const rangeEnd = checkOut || (isSelectingCheckOut && hoverDate > checkIn ? hoverDate : "");
  const totalGuests = adults + children;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-modal-backdrop"
      onClick={handleCloseModal}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF7F2] text-[#1d2b1f] rounded-3xl border border-[#dfd4c0] shadow-[0_28px_70px_-12px_rgba(10,18,12,0.55)] overflow-hidden max-h-[92vh] flex flex-col animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="relative flex items-center justify-between p-5 sm:p-6 bg-[#1b2b1f] text-white border-b border-[#c29053]/25 overflow-hidden shrink-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(194,144,83,0.18),transparent_60%)]"
          />
          <div className="relative z-10">
            <h3
              id="booking-modal-title"
              className="text-lg sm:text-xl font-serif font-medium text-white tracking-tight"
            >
              Reserve Your Stay
            </h3>
            <p className="text-[11px] sm:text-xs text-[#d6be96] mt-0.5">
              Instant Concierge Assistance &amp; Direct Rates
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="relative z-10 p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition-all duration-200 hover:rotate-90 cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8 sm:py-10 space-y-5 animate-fade-in-scale">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center border border-emerald-200 shadow-xs">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-2xl font-serif font-medium text-[#1d2b1f]">
                  Enquiry Ready on WhatsApp
                </h4>
                <p className="text-[#5e665d] text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light">
                  Your stay preferences for{" "}
                  <span className="font-medium text-[#1d2b1f]">
                    {selectedResort.name.replace(/^Wildvill\s+/i, "")}
                  </span>{" "}
                  ({formatDisplayDate(checkIn)} &ndash; {formatDisplayDate(checkOut)}) have been opened in WhatsApp.
                </p>
              </div>

              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8E2D5] text-xs text-[#5e665d]">
                <span>{nights} {nights === 1 ? "Night" : "Nights"}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{adults} {adults === 1 ? "Adult" : "Adults"}</span>
                {children > 0 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <span>{children} {children === 1 ? "Child" : "Children"}</span>
                  </>
                )}
                {pets > 0 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <span>{pets} {pets === 1 ? "Pet" : "Pets"}</span>
                  </>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#E8E2D5] bg-white hover:border-[#c29053] text-[#1d2b1f] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Edit Dates / Guests
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-7 py-2.5 rounded-full bg-[#1b2b1f] hover:bg-[#2a3f2e] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppSubmit} className="space-y-6">
              {/* Validation Alert */}
              {validationError && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2.5 animate-calendar-reveal">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* 1. SELECTED RETREAT */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5e665d] mb-2">
                  1. Selected Retreat
                </label>
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#1b2b1f] text-white border border-[#c29053]/30 shadow-md flex items-center gap-3.5 sm:gap-4">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-cover bg-center shrink-0 ring-1 ring-[#e2ba84]/35 shadow-sm"
                    style={{ backgroundImage: `url(${selectedResort.heroImage})` }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] uppercase tracking-wider font-semibold truncate text-[#e2ba84]">
                      {selectedResort.badge}
                    </div>
                    <div className="text-sm sm:text-base font-serif font-semibold truncate text-white mt-0.5">
                      {selectedResort.name.replace(/^Wildvill\s+/i, "")}
                    </div>
                    <div className="text-xs truncate text-white/75 mt-0.5">
                      From {selectedResort.startingPrice} / night
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-[#e2ba84]/30 text-[10px] font-semibold uppercase tracking-wider text-[#e2ba84] shrink-0">
                    <Sparkles className="w-3 h-3" />
                    Selected
                  </span>
                </div>
              </div>

              {/* 2. TRAVEL DATES */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5e665d] mb-2">
                  2. Travel Dates
                </label>

                <button
                  type="button"
                  onClick={() => setCalendarOpen((prev) => !prev)}
                  aria-expanded={calendarOpen}
                  className={`w-full px-3.5 py-3 rounded-2xl bg-white border transition-all duration-200 focus:outline-none shadow-xs flex items-center justify-between gap-2 text-left cursor-pointer ${
                    calendarOpen
                      ? "border-[#c29053] ring-2 ring-[#c29053]/15"
                      : "border-[#E8E2D5] hover:border-[#c29053]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Calendar className="w-4 h-4 text-[#b58742] shrink-0" />
                    {checkIn && checkOut ? (
                      <span className="text-xs sm:text-sm font-medium text-[#1d2b1f] truncate">
                        {formatDisplayDate(checkIn)} &ndash; {formatDisplayDate(checkOut)}
                      </span>
                    ) : checkIn ? (
                      <span className="text-xs sm:text-sm text-[#1d2b1f] truncate">
                        <span className="font-medium">{formatDisplayDate(checkIn)}</span>{" "}
                        <span className="text-[#737a71]">&rarr; Select Check-out Date</span>
                      </span>
                    ) : (
                      <span className="text-xs sm:text-sm text-[#737a71] truncate">
                        Select Check-in &amp; Check-out Dates
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {nights > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f7f0e4] border border-[#c29053]/30 text-[11px] font-semibold text-[#b58742]">
                        {nights} {nights === 1 ? "Night" : "Nights"}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-[#737a71] transition-transform duration-200 ${
                        calendarOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {calendarOpen && (
                  <div className="mt-2.5 p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E2D5] shadow-md space-y-3.5 animate-calendar-reveal">
                    {/* Calendar Header */}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={goToPrevMonth}
                        disabled={isCurrentMonth}
                        aria-label="Previous month"
                        className="p-1.5 rounded-full border border-[#E8E2D5] text-[#1d2b1f] hover:border-[#c29053] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div className="text-sm font-serif font-semibold text-[#1d2b1f]">
                        {MONTH_NAMES[viewMonth]} {viewYear}
                      </div>

                      <button
                        type="button"
                        onClick={goToNextMonth}
                        aria-label="Next month"
                        className="p-1.5 rounded-full border border-[#E8E2D5] text-[#1d2b1f] hover:border-[#c29053] cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Selection Status & Reset */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5e665d] bg-[#FAF7F2] px-3 py-2 rounded-xl border border-[#E8E2D5]/70">
                      <span>
                        {!checkIn
                          ? "Tap a date to select Check-in"
                          : !checkOut
                            ? `Check-in: ${formatDisplayDate(checkIn)} — tap Check-out date`
                            : `${formatDisplayDate(checkIn)} to ${formatDisplayDate(checkOut)} (${nights} ${
                                nights === 1 ? "night" : "nights"
                              })`}
                      </span>
                      {checkIn && (
                        <button
                          type="button"
                          onClick={handleClearDates}
                          className="font-semibold text-[#b58742] hover:text-[#1d2b1f] underline underline-offset-2 cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {WEEKDAYS.map((day) => (
                        <div
                          key={day}
                          className="py-1 text-[10px] font-bold uppercase tracking-wider text-[#737a71]"
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Days Grid */}
                    <div className="grid grid-cols-7 gap-y-1">
                      {calendarDays.map((dateKey, idx) => {
                        if (!dateKey) {
                          return <div key={`empty-${idx}`} className="h-9" />;
                        }

                        const dayNum = Number(dateKey.split("-")[2]);
                        const isPast = dateKey < todayKey;
                        const isBlockedCheckOut = isSelectingCheckOut && dateKey <= checkIn;
                        const isDisabled = isPast || isBlockedCheckOut;

                        const isStart = dateKey === checkIn;
                        const isEnd = Boolean(checkOut && dateKey === checkOut);
                        const isHoverEnd = Boolean(
                          !checkOut && isSelectingCheckOut && hoverDate > checkIn && dateKey === hoverDate
                        );
                        const isInRange = Boolean(
                          checkIn && rangeEnd && dateKey > checkIn && dateKey < rangeEnd
                        );

                        let cellClass =
                          "relative h-9 w-full flex items-center justify-center text-xs font-medium transition-colors ";

                        if (isStart && rangeEnd) {
                          cellClass += "bg-[#f7f0e4] rounded-l-full ";
                        } else if ((isEnd || isHoverEnd) && checkIn) {
                          cellClass += "bg-[#f7f0e4] rounded-r-full ";
                        } else if (isInRange) {
                          cellClass += "bg-[#f7f0e4] text-[#1d2b1f] ";
                        }

                        let btnClass =
                          "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 ";

                        if (isStart) {
                          btnClass += "bg-[#1b2b1f] text-white font-semibold shadow-xs scale-105 ";
                        } else if (isEnd) {
                          btnClass += "bg-[#c29053] text-white font-semibold shadow-xs scale-105 ";
                        } else if (isHoverEnd) {
                          btnClass +=
                            "bg-[#c29053]/25 text-[#1d2b1f] border border-[#c29053] font-semibold ";
                        } else if (isDisabled) {
                          btnClass += "text-[#c4bdb0] cursor-not-allowed ";
                        } else {
                          btnClass +=
                            "text-[#1d2b1f] hover:bg-[#e8e2d5]/60 active:scale-95 cursor-pointer ";
                        }

                        return (
                          <div key={dateKey} className={cellClass}>
                            <button
                              type="button"
                              disabled={isDisabled}
                              onClick={() => handleDateClick(dateKey)}
                              onMouseEnter={() => {
                                if (isSelectingCheckOut && dateKey > checkIn) {
                                  setHoverDate(dateKey);
                                }
                              }}
                              aria-label={formatDisplayDate(dateKey)}
                              aria-pressed={isStart || isEnd}
                              className={btnClass}
                            >
                              {dayNum}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#E8E2D5]/70 text-[11px] text-[#737a71]">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#1b2b1f]" />
                          Arrival
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#c29053]" />
                          Departure
                        </span>
                      </div>
                      {checkIn && checkOut && (
                        <button
                          type="button"
                          onClick={() => setCalendarOpen(false)}
                          className="font-semibold text-[#1b2b1f] hover:text-[#b58742] cursor-pointer"
                        >
                          Done
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. GUEST DETAILS */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5e665d]">
                    3. Guest Details
                  </label>
                  {(totalGuests > 0 || pets > 0) && (
                    <span className="text-[11px] font-medium text-[#b58742]">
                      {totalGuests > 0
                        ? `${totalGuests} ${totalGuests === 1 ? "Guest" : "Guests"}`
                        : "0 Guests"}
                      {pets > 0 ? ` · ${pets} ${pets === 1 ? "Pet" : "Pets"}` : ""}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <CounterField
                    label="Adults"
                    sublabel="12+ Years"
                    value={adults}
                    onDecrement={() => {
                      setAdults((c) => Math.max(0, c - 1));
                      if (validationError) setValidationError(null);
                    }}
                    onIncrement={() => {
                      setAdults((c) => c + 1);
                      if (validationError) setValidationError(null);
                    }}
                  />
                  <CounterField
                    label="Children"
                    sublabel="0–11 Years"
                    value={children}
                    onDecrement={() => setChildren((c) => Math.max(0, c - 1))}
                    onIncrement={() => setChildren((c) => c + 1)}
                  />
                  <CounterField
                    label="Pets"
                    sublabel="Pet Details"
                    value={pets}
                    onDecrement={() => setPets((c) => Math.max(0, c - 1))}
                    onIncrement={() => setPets((c) => c + 1)}
                  />
                </div>
              </div>

              {/* WhatsApp Submit Action */}
              <div className="pt-3 border-t border-[#E8E2D5]/80 space-y-2.5">
                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#1fa855] to-[#25D366] hover:from-[#1b964b] hover:to-[#20ba59] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-[0_10px_25px_-6px_rgba(37,211,102,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white shrink-0" />
                  <span>Send Enquiry via WhatsApp</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
