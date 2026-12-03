import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EMAIL, waLink } from "../lib/links";

// Accessibility statement (Israeli SI 5568 / WCAG 2.1 AA), same structure as
// the statement on the games' landing pages: what the site offers, how it was
// checked, and how to reach us. Opened from the footer, from the accessibility
// menu, or directly with the #accessibility-statement address.
// Keep every line true: update the lists and the date when the site changes.
// A part that is found not accessible gets fixed; if it cannot be fixed at
// once, it is named here in plain words until it is.

export const A11Y_STATEMENT_EVENT = "gabi:open-accessibility-statement";
export const A11Y_STATEMENT_HASH = "#accessibility-statement";

export const openAccessibilityStatement = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(A11Y_STATEMENT_EVENT));
};

const COPY = {
  he: {
    title: "הצהרת נגישות",
    updated: "עודכנה ב-3 בדצמבר 2026.",
    intro:
      "זהו אתר ההרצאות והסדנאות של גבי אהרון. חשוב לנו שכל אחד ואחת יוכלו להשתמש בו בנוחות. כאן מתואר מה נעשה כדי שהאתר יהיה נגיש, איך הוא נבדק, ואיך לפנות אלינו.",
    standardTitle: "התקן",
    standard:
      'אנו פועלים לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013, ושואפים לרמה AA של התקן הישראלי ת"י 5568, המבוסס על הנחיות WCAG 2.1.',
    offersTitle: "מה יש באתר",
    offers: [
      "תפריט נגישות קבוע (הכפתור העגול בתחתית המסך): גודל טקסט, ניגודיות משופרת, הדגשת קישורים, גופן קריא, גובה שורה, גווני אפור, הסתרת תמונות, הפחתת אנימציות והדגשת פוקוס. ההגדרות נשמרות גם לביקור הבא.",
      'קישור "דלגו לתוכן הראשי" בתחילת הדף, למי שמנווט במקלדת.',
      "אפשר להגיע לכל קישור ולחצן במקלדת, כולל בחירת הפורמט באזור ההזמנה, והמיקוד נראה לעין.",
      "לכל תמונה באתר יש תיאור חלופי, ולכל אחת מתמונות הגלריה יש תיאור משלה.",
      "הגלריה מחליפה תמונות מעצמה. אפשר לעצור אותה בלחצן שמתחתיה, והיא נעצרת גם כשמגיעים אליה במקלדת או בעכבר.",
      'האנימציות באתר מצטמצמות כאשר מופעלת במערכת ההעדפה "הפחתת תנועה", או בלחיצה על "הפחתת אנימציות" בתפריט הנגישות.',
      "צבעי הטקסט נבדקו מול הרקע לפי יחס הניגודיות של רמה AA.",
      "האתר זמין בעברית ובאנגלית, עם כיוון קריאה מתאים לכל שפה.",
      "אפשר לפנות בוואטסאפ או במייל. אין באתר טופס שחובה למלא.",
    ],
    testedTitle: "איך האתר נבדק",
    tested:
      "האתר נבדק בדצמבר 2026 בבדיקה פנימית: ניווט במקלדת בלבד, יחס הניגודיות של הטקסט, ושלכל תמונה, קישור ולחצן יש שם שקורא מסך מקריא. מה שנמצא בבדיקה תוקן.",
    externalTitle: "קישורים לאתרים אחרים",
    external:
      "הקישורים לוואטסאפ, לרשתות החברתיות ולהרצאות TED מובילים לאתרים ולשירותים אחרים, עם הסדרי נגישות משלהם.",
    contactTitle: "יצירת קשר בנושא נגישות",
    contactLead: "גבי אהרון",
    contactTail: "אם נתקלתם בקושי כלשהו באתר, כתבו לנו ונטפל בזה בהקדם.",
    whatsapp: "הודעה בוואטסאפ",
    or: "או",
    close: "סגירה",
  },
  en: {
    title: "Accessibility statement",
    updated: "Updated 3 December 2026.",
    intro:
      "This is the talks and workshops site of Gabi Aharon. We want everyone to be able to use it comfortably. Here we describe what was done to make the site accessible, how it was checked, and how to reach us.",
    standardTitle: "Standard",
    standard:
      "We work by the Israeli Equal Rights for Persons with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013, and aim for level AA of the Israeli standard SI 5568, which is based on WCAG 2.1.",
    offersTitle: "What the site offers",
    offers: [
      "A permanent accessibility menu (the round button at the bottom of the screen): text size, enhanced contrast, underlined links, a readable font, line height, grayscale, hidden images, reduced animations and highlighted focus. Your settings are kept for the next visit.",
      "A “Skip to main content” link at the top of the page, for keyboard navigation.",
      "You can reach every link and control with the keyboard, including the format choice in the booking area, and focus is visible.",
      "Every picture on the site has an alternative description, and each gallery photo has a description of its own.",
      "The gallery changes photos by itself. You can stop it with the button under it, and it also pauses when you reach it with the keyboard or the mouse.",
      "The animations on the site are reduced when “reduce motion” is turned on in your system, or when you choose “Reduce motion” in the accessibility menu.",
      "Text colours were checked against the background by the level AA contrast ratio.",
      "The site is available in Hebrew and in English, each with its own reading direction.",
      "You can write on WhatsApp or by email. There is no form you must fill in.",
    ],
    testedTitle: "How the site was checked",
    tested:
      "The site was checked in December 2026 in an internal review: keyboard-only navigation, the contrast ratio of the text, and that every picture, link and button has a name a screen reader reads out. What the review found was fixed.",
    externalTitle: "Links to other sites",
    external:
      "The links to WhatsApp, the social networks and the TED talks lead to other sites and services, with accessibility arrangements of their own.",
    contactTitle: "Contact for accessibility",
    contactLead: "Gabi Aharon",
    contactTail: "If you meet any difficulty on the site, write to us and we will take care of it promptly.",
    whatsapp: "a WhatsApp message",
    or: "or",
    close: "Close",
  },
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function AccessibilityStatement({ language = "he" }) {
  const [open, setOpen] = useState(false);
  const sheetRef = useRef(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const copy = COPY[language] ?? COPY.he;
  const isHebrew = language === "he";

  useEffect(() => {
    const show = () => {
      returnFocusRef.current = document.activeElement;
      setOpen(true);
    };
    const onHash = () => {
      if (window.location.hash === A11Y_STATEMENT_HASH) show();
    };
    window.addEventListener(A11Y_STATEMENT_EVENT, show);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      window.removeEventListener(A11Y_STATEMENT_EVENT, show);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !sheetRef.current) return;
      const items = Array.from(sheetRef.current.querySelectorAll(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
      if (window.location.hash === A11Y_STATEMENT_HASH) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      const back = returnFocusRef.current;
      if (back && typeof back.focus === "function") back.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-statement-title"
        dir={isHebrew ? "rtl" : "ltr"}
        lang={isHebrew ? "he" : "en"}
        className="relative max-h-full w-full max-w-2xl overflow-y-auto rounded-[1.8rem] border border-white/12 bg-[#0b0b0b] p-6 text-start text-white shadow-[0_24px_90px_rgba(0,0,0,0.6)] md:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label={copy.close}
          className="absolute top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 transition-colors hover:border-gold/50 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          style={{ insetInlineEnd: "1rem" }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <h2 id="a11y-statement-title" className="pe-14 text-3xl font-assistant-extrabold text-white">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm text-slate-400">{copy.updated}</p>
        <p className="mt-5 text-base leading-relaxed text-slate-200">{copy.intro}</p>

        <h3 className="mt-7 text-lg font-bold text-gold">{copy.standardTitle}</h3>
        <p className="mt-2 text-base leading-relaxed text-slate-200">{copy.standard}</p>

        <h3 className="mt-7 text-lg font-bold text-gold">{copy.offersTitle}</h3>
        <ul className="mt-2 list-disc space-y-2 ps-5 text-base leading-relaxed text-slate-200">
          {copy.offers.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <h3 className="mt-7 text-lg font-bold text-gold">{copy.testedTitle}</h3>
        <p className="mt-2 text-base leading-relaxed text-slate-200">{copy.tested}</p>

        <h3 className="mt-7 text-lg font-bold text-gold">{copy.externalTitle}</h3>
        <p className="mt-2 text-base leading-relaxed text-slate-200">{copy.external}</p>

        <h3 className="mt-7 text-lg font-bold text-gold">{copy.contactTitle}</h3>
        <p className="mt-2 text-base leading-relaxed text-slate-200">
          {copy.contactLead}:{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-white underline decoration-gold/60 underline-offset-4 hover:text-gold"
          >
            <bdi>{EMAIL}</bdi>
          </a>{" "}
          {copy.or}{" "}
          <a
            href={waLink("generic", language)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline decoration-gold/60 underline-offset-4 hover:text-gold"
          >
            {copy.whatsapp}
          </a>
          . {copy.contactTail}
        </p>
      </div>
    </div>
  );
}
