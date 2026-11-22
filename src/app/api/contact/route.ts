import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let name = "";
  let email = "";
  let message = "";
  try {
    ({ name, email, message } = await req.json());
  } catch {
    return Response.json({ error: "Malformed request." }, { status: 400 });
  }

  if (!String(name).trim()) {
    return Response.json({ error: "Tell us your name." }, { status: 400 });
  }
  if (!EMAIL.test(String(email))) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (String(message).trim().length < 4) {
    return Response.json({ error: "Add a short message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  // No mail service wired: say so and let the form hand the customer a
  // prefilled email — never confirm a message that went nowhere.
  if (!key) {
    console.error("Contact form submitted but RESEND_API_KEY is not set.");
    return Response.json(
      {
        error: "Our message desk is offline for a moment. Email the concierge directly and a real person will reply.",
        fallback: true,
      },
      { status: 503 },
    );
  }

  const resend = new Resend(key);
  const to = process.env.CONTACT_TO_EMAIL ?? "concierge@freshandfamous.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: String(email),
      subject: `New enquiry from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    // Real reason to the logs; a calm message (and the email fallback) to the customer.
    console.error("Contact email failed:", err);
    return Response.json(
      {
        error: "We couldn't send that just now. Email the concierge directly and we'll reply.",
        fallback: true,
      },
      { status: 500 },
    );
  }
}
