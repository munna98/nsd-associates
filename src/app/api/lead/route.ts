import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/site.config";

export interface LeadPayload {
  type: "configurator" | "spec-sheet" | "checklist" | "contact";
  name: string;
  country: string;
  company?: string;
  whatsapp: string;
  email?: string;
  capacityInterest?: string;
  message?: string;
  configuratorSummary?: {
    capacityLabel: string;
    automationLabel: string;
    packagingLabels: string[];
    estimatedFloorArea: string;
    estimatedPower: string;
    estimatedRawWater: string;
  };
  requestedModel?: string;
}

function formatLeadText(payload: LeadPayload): string {
  const lines: string[] = [
    `NSD ASSOCIATES — NEW ${payload.type.toUpperCase()} INQUIRY`,
    `====================================================`,
    `Name: ${payload.name}`,
    `Country: ${payload.country}`,
    `Company: ${payload.company || "Not provided"}`,
    `WhatsApp: ${payload.whatsapp}`,
    `Email: ${payload.email || "Not provided"}`,
  ];

  if (payload.requestedModel) {
    lines.push(`Requested Spec Sheet: ${payload.requestedModel}`);
  }
  if (payload.capacityInterest) {
    lines.push(`Capacity Interest: ${payload.capacityInterest}`);
  }
  if (payload.configuratorSummary) {
    const c = payload.configuratorSummary;
    lines.push(
      "",
      "--- PLANT CONFIGURATOR SELECTIONS ---",
      `Capacity: ${c.capacityLabel}`,
      `Automation: ${c.automationLabel}`,
      `Packaging: ${c.packagingLabels.join(", ")}`,
      `Est. Floor Area: ${c.estimatedFloorArea}`,
      `Est. Connected Load: ${c.estimatedPower}`,
      `Est. Raw Water Input: ${c.estimatedRawWater}`
    );
  }
  if (payload.message) {
    lines.push("", "--- NOTES / MESSAGE ---", payload.message);
  }

  return lines.join("\n");
}

async function sendViaResend(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL;
  const fromEmail = process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev";
  if (!apiKey || !toEmail) return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      text,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API error: ${response.status} ${errText}`);
  }
  return true;
}

async function sendViaSmtp(subject: string, text: string) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.LEAD_TO_EMAIL;
  const fromEmail = process.env.LEAD_FROM_EMAIL || user;

  if (!host || !user || !pass || !toEmail) return false;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    subject,
    text,
  });

  return true;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;

    const name = body.name?.trim() || "";
    const country = body.country?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const type = body.type || "contact";

    if (!name || !country || !whatsapp) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your name, country, and WhatsApp number.",
        },
        { status: 400 }
      );
    }

    const sanitizedPayload: LeadPayload = {
      type,
      name,
      country,
      company: body.company?.trim(),
      whatsapp,
      email: body.email?.trim(),
      capacityInterest: body.capacityInterest?.trim(),
      message: body.message?.trim(),
      requestedModel: body.requestedModel?.trim(),
      configuratorSummary: body.configuratorSummary,
    };

    const subject = `[NSD ${type.toUpperCase()}] ${name} (${country})`;
    const textBody = formatLeadText(sanitizedPayload);

    let deliveredVia: "smtp" | "resend" | "log" = "log";

    if (await sendViaSmtp(subject, textBody)) {
      deliveredVia = "smtp";
    } else if (await sendViaResend(subject, textBody)) {
      deliveredVia = "resend";
    } else {
      // No email transport env vars configured yet — log cleanly for verification.
      console.info("[Lead API - Email env not configured]", textBody);
    }

    return NextResponse.json({
      ok: true,
      deliveredVia,
      promise: siteConfig.conversion.responsePromise,
    });
  } catch (error) {
    console.error("[Lead API Error]", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send right now. Please reach us directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
