"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/app/newsletter-action";

/**
 * The one newsletter field on the site, footer only, 280px wide
 * (full width on mobile). No pop-up anywhere.
 * hideLabel renders the label screen-reader only, for the footer
 * newsletter band, where the band's own line is the visible label.
 * The form wiring is the same either way.
 */
export default function NewsletterForm({
  hideLabel = false,
  className = "mt-4",
}: {
  hideLabel?: boolean;
  className?: string;
}) {
  const [state, formAction] = useActionState(subscribeNewsletter, {
    ok: false,
    error: "",
  });
  return (
    <form action={formAction} className={className}>
      <label htmlFor="newsletter-email" className={hideLabel ? "sr-only" : "text-sm font-semibold text-text"}>
        Get one email a week with new guides
      </label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder="you@example.com"
          className="h-12 w-full rounded-lg border border-line bg-card px-4 text-base text-text placeholder:text-muted focus:border-accent sm:w-[280px]"
        />
        <button type="submit" className="btn-primary w-full sm:w-auto">
          Subscribe
        </button>
      </div>
      {state.error && (
        <p role="alert" className="mt-2 text-sm text-text">
          {state.error}
        </p>
      )}
      {state.ok && (
        <p role="status" className="mt-2 text-sm text-text">
          Thanks — your email was received.
        </p>
      )}
    </form>
  );
}
