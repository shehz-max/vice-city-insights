import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { postFormSubmit } from "@/lib/formsubmit";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vice City Insights — corrections, missing guides and feedback.",
  alternates: { canonical: "/contact" },
};

const TOPICS = ["Correction", "Tip", "Other"] as const;

async function submitContact(formData: FormData) {
  "use server";
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const topic = String(formData.get("topic") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    redirect("/contact?error=name");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    redirect("/contact?error=email");
  }
  if (!TOPICS.includes(topic as (typeof TOPICS)[number])) {
    redirect("/contact?error=topic");
  }
  if (message.length < 10 || message.length > 5000) {
    redirect("/contact?error=message");
  }
  // Validated on the server, then delivered to the owner's inbox
  // via FormSubmit. A success redirect happens only when FormSubmit
  // confirms the delivery; a failure shows an honest error.
  const sent = await postFormSubmit(
    { name, email, topic, message },
    `New contact message (${topic}) — Vice City Insights`,
    "https://vicecityinsights.com/contact"
  );
  if (!sent) {
    redirect("/contact?error=send");
  }
  redirect("/contact?sent=1");
}

async function ContactStatus({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  const { sent, error } = await searchParams;
  if (sent) {
    return (
      <p role="status" className="rounded-lg border border-line bg-surface p-4 text-text">
        Thanks — your message passed our checks and was received.
      </p>
    );
  }
  if (error) {
    if (error === "send") {
      return (
        <p role="alert" className="rounded-lg border border-line bg-surface p-4 text-text">
          The message could not be sent. Please try again, or email us
          directly at shehzad.akhtar124@gmail.com.
        </p>
      );
    }
    return (
      <p role="alert" className="rounded-lg border border-line bg-surface p-4 text-text">
        Please check the {error} field and try again.
      </p>
    );
  }
  return null;
}

const inputClass =
  "w-full rounded-lg border border-line bg-card px-4 text-base text-text placeholder:text-muted focus:border-accent";

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; error?: string }>;
}) {
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Contact
      </nav>
      <header>
        <h1 className="text-[32px] leading-[1.2]">Contact</h1>
        <p className="mt-3 text-[17px] text-text">
          Spotted an error, or want a guide we have not written yet? Tell us.
          We read every message, and usually reply within 2 days.
        </p>
        <ul className="mt-3 space-y-1 text-[17px] text-text">
          <li><strong>Correction</strong> — a fact, date or link is wrong.</li>
          <li><strong>Tip</strong> — something we should cover.</li>
          <li><strong>Missing guide</strong> — a guide you want us to write.</li>
        </ul>
        <p className="mt-3 text-[15px] text-muted">
          Prefer email? Write to shehzad.akhtar124@gmail.com — we usually
          reply within 2 days.
        </p>
      </header>
      <Suspense>
        <ContactStatus searchParams={searchParams} />
      </Suspense>
      <form action={submitContact} className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold text-text">Name</label>
          <input id="name" name="name" required minLength={2} maxLength={100}
            className={`${inputClass} h-12`} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold text-text">Email</label>
          <input id="email" name="email" type="email" required maxLength={200}
            className={`${inputClass} h-12`} />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1 block text-sm font-semibold text-text">Topic</label>
          <select id="topic" name="topic" required defaultValue="Correction"
            className={`${inputClass} h-12`}>
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-semibold text-text">Message</label>
          <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6}
            className={`${inputClass} py-3`} />
        </div>
        <button type="submit" className="btn-primary w-full sm:w-[200px]">
          Send message
        </button>
      </form>
    </div>
  );
}
