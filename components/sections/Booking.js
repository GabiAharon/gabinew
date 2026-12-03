import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { EASE } from "../../lib/motion";
import { AI_PORTFOLIO_URL } from "../../lib/content";
import { openWhatsAppText, emailLink } from "../../lib/links";
import { MagneticButton, SectionKicker } from "../ui";

// What can actually be ordered: two topics, and for each one a hands-on talk
// or an ongoing workshop. Same editorial language as the lecture chapters
// (rules and whitespace, no nested cards); every format row is a real choice
// that fills in the WhatsApp message, so the visitor never writes from zero.

const FormatRow = ({ topic, format, selected, onSelect }) => (
  <button
    type="button"
    role="radio"
    aria-checked={selected}
    onClick={onSelect}
    className={`group/row relative flex w-full items-start gap-4 border-t px-3 py-5 text-start transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 ${
      selected ? "border-gold bg-gold/[0.06]" : "border-white/12 hover:border-gold/50 hover:bg-white/[0.02]"
    }`}
  >
    <span
      aria-hidden="true"
      className={`mt-1.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
        selected ? "border-gold" : "border-white/30 group-hover/row:border-gold/60"
      }`}
    >
      <span className={`h-2.5 w-2.5 rounded-full bg-gold transition-transform duration-300 ${selected ? "scale-100" : "scale-0"}`} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-xl font-assistant-extrabold text-white md:text-2xl">{format.name}</span>
        <span className="text-sm font-bold tracking-wide text-gold">{format.meta}</span>
      </span>
      <span className="mt-1.5 block text-base leading-relaxed text-slate-300">{format.line}</span>
      <span className="sr-only"> - {topic.label}</span>
    </span>
  </button>
);

export default function Booking({ booking, language }) {
  const [choice, setChoice] = useState(null); // { topic, format }
  const [note, setNote] = useState("");
  const isHebrew = language === "he";
  const LinkArrow = isHebrew ? ArrowUpLeft : ArrowUpRight;

  const chosenTopic = choice ? booking.topics.find((x) => x.key === choice.topic) : null;
  const chosenFormat = chosenTopic ? chosenTopic.formats.find((x) => x.key === choice.format) : null;

  const message = () => {
    const parts = [booking.waHello];
    parts.push(chosenFormat ? booking.waChoice(chosenFormat.name, chosenFormat.meta, chosenTopic.label) : booking.waGeneric);
    if (note.trim()) parts.push(booking.waNote(note.trim()));
    return parts.join(" ");
  };

  return (
    <section id="booking" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,222,89,0.07),transparent_55%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <SectionKicker>{booking.kicker}</SectionKicker>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-6 font-assistant-extrabold tracking-tight text-white"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.15 }}
        >
          {booking.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.72, delay: 0.08, ease: EASE }}
          className="text-balance mt-5 text-lg leading-relaxed text-slate-300 md:text-xl"
        >
          {booking.subtitle}
        </motion.p>
      </div>

      <div className="relative mx-auto mt-14 max-w-6xl px-6 md:mt-20">
        <div className="grid gap-16 md:grid-cols-2 md:gap-0">
          {booking.topics.map((topic, index) => (
            <motion.article
              key={topic.key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: EASE }}
              className={`flex flex-col ${index === 0 ? "md:pe-14" : "md:border-s md:border-white/10 md:ps-14"}`}
            >
              <p className="text-sm font-bold tracking-[0.12em] text-gold">{topic.label}</p>
              <h3 className="mt-3 text-3xl font-assistant-extrabold leading-tight text-white md:text-4xl">{topic.title}</h3>
              <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">{topic.description}</p>

              <div role="radiogroup" aria-label={topic.label} className="mt-8 border-b border-white/12 md:mt-auto md:pt-8">
                {topic.formats.map((format) => (
                  <FormatRow
                    key={format.key}
                    topic={topic}
                    format={format}
                    selected={Boolean(choice) && choice.topic === topic.key && choice.format === format.key}
                    onSelect={() => setChoice({ topic: topic.key, format: format.key })}
                  />
                ))}
              </div>

              <div className="mt-5 min-h-[1.75rem]">
                {topic.linkLabel && (
                  <a
                    href={AI_PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
                  >
                    {topic.linkLabel}
                    <LinkArrow className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto mt-16 max-w-3xl text-center md:mt-20"
        >
          <h3 className="text-xl font-assistant-extrabold text-white md:text-2xl">{booking.fitTitle}</h3>
          <p className="text-balance mt-3 text-base leading-relaxed text-slate-300 md:text-lg">{booking.fitBody}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto mt-12 max-w-2xl text-center"
        >
          <p aria-live="polite" className="min-h-[1.75rem] text-base text-slate-300">
            {chosenFormat ? (
              <>
                <span className="text-slate-400">{booking.chosen}</span>{" "}
                <span className="font-bold text-gold">
                  {chosenFormat.name}, {chosenFormat.meta}
                </span>{" "}
                <span className="text-slate-400">·</span> <span className="font-semibold text-white">{chosenTopic.label}</span>
              </>
            ) : (
              <span className="text-slate-400">{booking.pickHint}</span>
            )}
          </p>

          <label htmlFor="booking-note" className="mt-8 block text-base font-semibold text-white">
            {booking.noteLabel}
          </label>
          <input
            id="booking-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={220}
            placeholder={booking.notePlaceholder}
            autoComplete="off"
            className="mt-3 w-full border-0 border-b border-white/25 bg-transparent px-1 py-3 text-center text-lg text-white placeholder-slate-500 transition-colors focus:border-gold focus:outline-none focus:ring-0"
          />

          <div className="mt-9 flex justify-center">
            <MagneticButton
              onClick={() => openWhatsAppText(message())}
              className="flex items-center justify-center gap-3 rounded-full bg-gold px-7 py-4 text-base font-bold text-ink shadow-[0_16px_40px_rgba(255,222,89,0.2)] md:px-9 md:text-lg"
            >
              <MessageCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
              {booking.cta}
            </MagneticButton>
          </div>

          <p className="mt-5 text-sm text-slate-400">{booking.hint}</p>
          <a
            href={emailLink(booking.emailSubject, message())}
            className="mt-3 inline-flex items-center gap-2 text-sm text-slate-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-gold"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {booking.email}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
