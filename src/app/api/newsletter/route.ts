import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let email = "";
  try {
    ({ email } = await req.json());
  } catch {
    return Response.json({ error: "Malformed request." }, { status: 400 });
  }

  if (!EMAIL.test(String(email))) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  // No mail service wired: don't collect an address we can't keep.
  if (!key) {
    console.error("Newsletter signup received but RESEND_API_KEY is not set.");
    return Response.json(
      { error: "Sign-ups open shortly. Write to concierge@freshandfamous.com and we'll add you." },
      { status: 503 },
    );
  }

  const resend = new Resend(key);
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  try {
    if (audienceId) {
      await resend.contacts.create({ email, audienceId, unsubscribed: false });
    } else {
      const to = process.env.CONTACT_TO_EMAIL ?? "concierge@freshandfamous.com";
      const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";
      await resend.emails.send({
        from,
        to,
        subject: "New newsletter signup",
        text: `New signup for the 6ES list: ${email}`,
      });
    }
    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("Newsletter signup failed:", err);
    return Response.json(
      { error: "We couldn't add you just now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
