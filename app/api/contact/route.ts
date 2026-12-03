import { NextResponse } from "next/server";
import { PERSON } from "@/lib/site";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  category?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();
  const category = (body.category ?? "Portfolio Inquiry").trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!message || message.length < 5) {
    return NextResponse.json({ ok: false, error: "Please enter a short message." }, { status: 400 });
  }

  const subject = `[Portfolio · ${category}] New message from ${name}`;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>",
          to: [PERSON.email],
          reply_to: email,
          subject,
          text: `From: ${name} <${email}>\nCategory: ${category}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { message?: string };
        return NextResponse.json(
          { ok: false, error: errData.message || "Failed to deliver email via Resend." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "resend" });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Network error while sending email." },
        { status: 502 }
      );
    }
  }

  const web3FormsKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() || "c7227e6a-06f0-4b22-b9fb-b738be029acd";
  if (web3FormsKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: "Jeevan Portfolio",
          name,
          email,
          replyto: email,
          message: `Category: ${category}\n\n${message}`,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        return NextResponse.json(
          { ok: false, error: data.message || "Failed to deliver email via Web3Forms." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "web3forms" });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Network error while sending email." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      needsSetup: true,
      error: "Direct email delivery is not configured yet. Add WEB3FORMS_ACCESS_KEY or RESEND_API_KEY in .env.local.",
    },
    { status: 503 }
  );
}
