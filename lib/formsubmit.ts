/**
 * FormSubmit delivery for the two site forms (footer newsletter and
 * /contact). FormSubmit is a free form-to-email endpoint: a POST to
 * the ajax endpoint delivers a table of the fields to the owner's
 * inbox. The endpoint was activated on 26 Nov 2026 (activation
 * email 15:57 PKT, confirmed by a test submission landing in the
 * inbox the same day). A Referer header is required: without one
 * FormSubmit answers "Make sure you open this page through a web
 * server". The Referer is the canonical site URL of the page the
 * form lives on. The _honey honeypot must stay empty; a non-empty
 * value is treated as spam. Success is only reported when
 * FormSubmit answers success true — a network or service failure
 * returns false and the form must show an honest error.
 */
const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/shehzad.akhtar124@gmail.com";

export async function postFormSubmit(
  fields: Record<string, string>,
  subject: string,
  referer: string
): Promise<boolean> {
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: referer,
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _honey: "",
        _captcha: "false",
      }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: string | boolean };
    return data.success === true || data.success === "true";
  } catch {
    return false;
  }
}
