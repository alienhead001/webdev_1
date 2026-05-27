"use client";

import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { ROOMS } from "@/lib/constants";

interface FormState {
  name:     string;
  email:    string;
  phone:    string;
  checkIn:  string;
  checkOut: string;
  guests:   string;
  room:     string;
  message:  string;
}

const INITIAL: FormState = {
  name: "", email: "", phone: "", checkIn: "",
  checkOut: "", guests: "", room: "", message: "",
};

export default function ContactForm({ preselectedRoom }: { preselectedRoom?: string }) {
  const [form,       setForm]       = useState<FormState>({ ...INITIAL, room: preselectedRoom ?? "" });
  const [submitting, setSubmitting] = useState(false);
  const [success,    setSuccess]    = useState(false);
  const [error,      setError]      = useState("");

  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setSuccess(true);
      setForm(INITIAL);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <CheckCircle className="w-14 h-14 text-forest-500" />
        <h3 className="font-serif text-2xl text-forest-900">We&apos;ve received your request!</h3>
        <p className="font-sans text-base text-earth-600 max-w-sm leading-relaxed">
          Our team will reach out within 24 hours to confirm your dates and craft your perfect stay.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="font-sans text-sm text-gold-600 hover:underline mt-2"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="label-base">Full Name *</label>
          <input
            id="name"
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={set("name")}
            className="input-base"
          />
        </div>
        <div>
          <label htmlFor="email" className="label-base">Email *</label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={set("email")}
            className="input-base"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="label-base">Phone</label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={set("phone")}
            className="input-base"
          />
        </div>
        <div>
          <label htmlFor="guests" className="label-base">Number of Guests</label>
          <input
            id="guests"
            type="number"
            min="1"
            max="20"
            placeholder="e.g. 4"
            value={form.guests}
            onChange={set("guests")}
            className="input-base"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="checkIn" className="label-base">Check-in Date</label>
          <input
            id="checkIn"
            type="date"
            value={form.checkIn}
            onChange={set("checkIn")}
            className="input-base"
          />
        </div>
        <div>
          <label htmlFor="checkOut" className="label-base">Check-out Date</label>
          <input
            id="checkOut"
            type="date"
            value={form.checkOut}
            onChange={set("checkOut")}
            className="input-base"
          />
        </div>
      </div>

      <div>
        <label htmlFor="room" className="label-base">Preferred Accommodation</label>
        <select
          id="room"
          value={form.room}
          onChange={set("room")}
          className="input-base"
        >
          <option value="">Any / Not sure yet</option>
          {ROOMS.map((r) => (
            <option key={r.slug} value={r.slug}>{r.name} ({r.type})</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="label-base">Message</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your occasion, preferences, or any special requirements…"
          value={form.message}
          onChange={set("message")}
          className="input-base resize-none"
        />
      </div>

      {error && (
        <p className="font-sans text-sm text-red-600">{error}</p>
      )}

      <Button type="submit" variant="primary" size="lg" className="w-full justify-center" disabled={submitting}>
        {submitting ? (
          <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Sending…</>
        ) : (
          "Send Enquiry"
        )}
      </Button>
    </form>
  );
}
