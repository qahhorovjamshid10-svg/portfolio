"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  Send,
  Github,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Download,
  Eye,
  Linkedin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioProvider";
import { SectionHeader } from "./SectionHeader";
import { SpotlightSurface } from "./SpotlightSurface";

export function ContactSection() {
  const { locale, reducedMotion } = usePortfolio();
  const { personal } = portfolioData;

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [senderName, setSenderName] = useState("");
  const [senderContact, setSenderContact] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState<"success" | "error" | null>(
    null
  );
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setFormStatus(null);
    setFormFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: senderName,
          contact: senderContact,
          message: messageBody,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setFormStatus("error");
        setFormFeedback(
          data?.error ||
            (locale === "en"
              ? "Failed to send message. Please try again or reach out via Telegram."
              : "Xabar yuborishda xatolik yuz berdi. Iltimos qayta urinib ko‘ring.")
        );
      } else {
        setFormStatus("success");
        setFormFeedback(
          locale === "en"
            ? "Your message has been sent directly to my Telegram! I will review it and get back to you soon."
            : "Xabaringiz muvaffaqiyatli Telegram botimga yuborildi! Ko‘rib chiqib, tez orada sizga yozaman."
        );
        setSenderName("");
        setSenderContact("");
        setMessageBody("");
      }
    } catch {
      setFormStatus("error");
      setFormFeedback(
        locale === "en"
          ? "Network error occurred. Please try again."
          : "Tarmoq xatoligi yuz berdi. Qayta urinib ko‘ring."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32 bg-obsidian"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={locale === "en" ? "08 · CONTACT & INQUIRIES" : "08 · ALOQA"}
          title={locale === "en" ? "Let’s Connect" : "Bog‘lanish"}
          subtitle={
            locale === "en"
              ? "Available for Junior Frontend Developer roles, React & TypeScript web applications, and collaborative product teams."
              : "Junior Frontend Developer bo‘sh ish o‘rinlari, React va TypeScript loyihalari hamda hamkorlik uchun ochiqman."
          }
          rightMeta={
            locale === "en" ? "DIRECT DISPATCH" : "TO‘G‘RIDAN-TO‘G‘RI ALOQA"
          }
        />

        <div
          id="contact-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
        >
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <SpotlightSurface accent="gold" rounded="2xl" className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>EMAIL</span>
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="block font-mono text-xs sm:text-sm text-ivory hover:text-gold transition-colors break-all"
                  >
                    {personal.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personal.email, "email")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-obsidian border border-hairline hover:border-gold text-[11px] font-mono uppercase tracking-wider text-muted hover:text-gold transition-colors shrink-0 self-start sm:self-center"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                      <span className="text-gold">
                        {locale === "en" ? "Copied" : "Nusxalandi"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{locale === "en" ? "Copy" : "Nusxa"}</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightSurface>

            {/* Phone Card */}
            <SpotlightSurface accent="gold" rounded="2xl" className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{locale === "en" ? "PHONE" : "TELEFON"}</span>
                  </div>
                  <a
                    href={personal.phoneHref}
                    className="block font-mono text-sm text-ivory hover:text-gold transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personal.phone, "phone")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-obsidian border border-hairline hover:border-gold text-[11px] font-mono uppercase tracking-wider text-muted hover:text-gold transition-colors shrink-0 self-start sm:self-center"
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                      <span className="text-gold">
                        {locale === "en" ? "Copied" : "Nusxalandi"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{locale === "en" ? "Copy" : "Nusxa"}</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightSurface>

            {/* Telegram, GitHub & LinkedIn */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={personal.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-surface/85 border border-hairline hover:border-gold/50 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    TELEGRAM
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-muted group-hover:text-gold transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-ivory truncate">
                  {personal.telegramHandle}
                </span>
              </a>

              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-surface/85 border border-hairline hover:border-gold/50 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GITHUB
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-muted group-hover:text-gold transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-ivory truncate">
                  {personal.githubHandle}
                </span>
              </a>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-surface/85 border border-hairline hover:border-gold/50 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    LINKEDIN
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-muted group-hover:text-gold transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-ivory truncate">
                  {personal.linkedinHandle}
                </span>
              </a>
            </div>

            {/* Location & CV Download / View */}
            <div className="p-5 sm:p-6 rounded-2xl bg-surface/85 border border-hairline space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    {locale === "en" ? "BASE LOCATION" : "MANZIL"}
                  </span>
                  <span className="font-sans text-sm font-medium text-ivory">
                    {personal.location[locale]}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-hairline">
                <a
                  href={personal.cvPdfUrl}
                  download={personal.cvDownloadName}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-gold text-obsidian hover:bg-gold-light text-xs font-mono font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {locale === "en" ? "Download CV" : "CV Yuklash"}
                  </span>
                </a>

                <a
                  href={personal.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-obsidian border border-gold/40 hover:border-gold text-xs font-mono uppercase tracking-[0.12em] text-gold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {locale === "en" ? "View Resume" : "CV Ko‘rish"}
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Sculptural Telegram Bot Direct Message Composer */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightSurface accent="gold" rounded="3xl" className="p-6 sm:p-8 lg:p-10">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="pb-4 border-b border-hairline flex items-center justify-between gap-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory">
                    {locale === "en"
                      ? "Compose Direct Message"
                      : "To‘g‘ridan-To‘g‘ri Xabar Yuborish"}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-gold/10 border border-gold/30 font-mono text-[10px] uppercase tracking-wider text-gold shrink-0">
                    TELEGRAM BOT
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label
                      htmlFor="sender-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {locale === "en" ? "Your Name" : "Ismingiz"}
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={
                        locale === "en" ? "e.g. Alex Rivera" : "Masalan: Azizbek"
                      }
                      className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-hairline text-ivory text-sm font-sans placeholder:text-subtle focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="sender-contact"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                    >
                      {locale === "en"
                        ? "Telegram / Phone / Email"
                        : "Telegram, Telefon yoki Email"}
                    </label>
                    <input
                      id="sender-contact"
                      type="text"
                      required
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder={
                        locale === "en"
                          ? "@username, +998... or email"
                          : "@username, +998... yoki email"
                      }
                      className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-hairline text-ivory text-sm font-sans placeholder:text-subtle focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="sender-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    {locale === "en"
                      ? "Project or Role Details"
                      : "Xabar mazmuni"}
                  </label>
                  <textarea
                    id="sender-message"
                    rows={5}
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder={
                      locale === "en"
                        ? "Tell me about the frontend role, team, or interactive web project..."
                        : "Front-End vakansiyasi yoki loyiha haqida qisqacha yozing..."
                    }
                    className="w-full px-4 py-3 rounded-xl bg-obsidian/90 border border-hairline text-ivory text-sm font-sans placeholder:text-subtle focus:outline-none focus:border-gold transition-colors resize-y"
                  />
                </div>

                {formFeedback && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`font-mono text-xs px-4 py-3 rounded-xl border ${
                      formStatus === "error"
                        ? "text-cellix-red bg-obsidian border-cellix-red/40"
                        : "text-gold bg-obsidian border-gold/30"
                    }`}
                  >
                    {formFeedback}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full bg-gold text-obsidian hover:bg-gold-light disabled:opacity-60 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors shadow-[0_10px_30px_rgba(222,192,138,0.16)]"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isSending
                        ? locale === "en"
                          ? "Sending..."
                          : "Yuborilmoqda..."
                        : locale === "en"
                          ? "Send Message"
                          : "Xabar Yuborish"}
                    </span>
                  </button>

                  <a
                    href={personal.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3.5 rounded-full bg-obsidian border border-hairline hover:border-gold text-ivory hover:text-gold font-mono text-xs uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>Telegram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </SpotlightSurface>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
