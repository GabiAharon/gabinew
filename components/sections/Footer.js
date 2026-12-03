import React from "react";
import { Sparkles } from "lucide-react";
import { openAccessibilityStatement } from "../AccessibilityStatement";

export default function Footer({ t }) {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}.
        </p>
        <p className="mt-2 flex items-center justify-center gap-1 text-xs text-gray-600">
          {t.footer.made} <Sparkles className="h-3 w-3 text-gold" />
        </p>
        <button
          type="button"
          onClick={openAccessibilityStatement}
          aria-haspopup="dialog"
          className="mt-4 inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-gray-300 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
        >
          {t.footer.accessibility}
        </button>
      </div>
    </footer>
  );
}
