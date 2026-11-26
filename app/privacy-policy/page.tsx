import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Vice City Insights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Privacy Policy
      </nav>
      <h1 className="font-display text-[32px] font-bold leading-[1.2] text-text">Privacy Policy</h1>
      <p className="text-sm text-muted">Last updated: 26 November 2026</p>
      <h2 className="font-display text-[22px] font-bold text-text">What we collect</h2>
      <p>Vice City Insights does not require an account and does not ask for your name, address or payment details. The contact form asks for a name, an email address and a message, only so we can reply to you.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Cookies and analytics</h2>
      <p>This site does not run advertising yet and does not use advertising cookies. If analytics are added later, this page will be updated first.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Third parties</h2>
      <p>Pages link out to sources such as Rockstar, guide sites and news sites. Those sites have their own privacy policies.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Contact</h2>
      <p>Questions about this policy: use the <Link href="/contact">Contact</Link> page.</p>
    </div>
  );
}
