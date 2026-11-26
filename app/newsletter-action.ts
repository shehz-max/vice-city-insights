"use server";

import { postFormSubmit } from "@/lib/formsubmit";

/**
 * Footer newsletter sign-up. Server-validated, then delivered to
 * the owner's inbox via FormSubmit. A success state is only
 * returned when FormSubmit confirms the delivery; a failure
 * returns an honest error instead of a fake success message.
 */
export async function subscribeNewsletter(
  _prev: { ok: boolean; error: string },
  formData: FormData
): Promise<{ ok: boolean; error: string }> {
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return { ok: false, error: "Enter a valid email address." };
  }
  const sent = await postFormSubmit(
    { email },
    "New newsletter sign-up — Vice City Insights",
    "https://vicecityinsights.com/"
  );
  if (!sent) {
    return {
      ok: false,
      error: "We could not save your email. Please try again later.",
    };
  }
  return { ok: true, error: "" };
}
