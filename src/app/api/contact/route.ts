import { NextResponse } from "next/server";

import { firestore } from "@/lib/firebase-admin";
import { resend } from "@/lib/resend";
import { site } from "@/lib/site";
import { twilioClient } from "@/lib/twilio";
import type { ContactFormData } from "@/types/contact";

interface ContactRequestBody extends ContactFormData {
  website?: string; // honeypot — real visitors never fill this
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;

    // Bots tend to fill every field, including hidden ones. Silently
    // "succeed" without doing any work so they don't learn to skip it.
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const { name, email, phone, service, eventDate, message } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const submission = {
      name,
      email,
      phone,
      service: service || "Not specified",
      eventDate: eventDate || null,
      message,
      createdAt: new Date().toISOString(),
    };

    // Save the lead first. This must succeed regardless of whether the
    // email or WhatsApp notification below fails for any reason.
    const docRef = await firestore.collection("contactSubmissions").add(submission);

    const notifyEmail = process.env.CONTACT_EMAIL_TO;
    const notifyWhatsApp = process.env.OWNER_WHATSAPP_TO;

    const [emailResult, whatsappResult] = await Promise.allSettled([
      notifyEmail
        ? resend.emails.send({
            from: process.env.CONTACT_EMAIL_FROM ?? "onboarding@resend.dev",
            to: notifyEmail,
            subject: `New enquiry from ${name} — ${site.name}`,
            html: `
              <h2>New enquiry from the ${site.name} website</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Service:</strong> ${submission.service}</p>
              <p><strong>Event date:</strong> ${submission.eventDate ?? "Not specified"}</p>
              <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
            `,
          })
        : Promise.resolve(null),
      notifyWhatsApp
        ? twilioClient.messages.create({
            from: process.env.TWILIO_WHATSAPP_FROM,
            to: notifyWhatsApp,
            body:
              `New enquiry — ${name} (${phone})\n` +
              `Service: ${submission.service}\n` +
              `${message.slice(0, 200)}`,
          })
        : Promise.resolve(null),
    ]);

    if (emailResult.status === "rejected") {
      console.error("Contact email failed:", emailResult.reason);
    }
    if (whatsappResult.status === "rejected") {
      console.error("Contact WhatsApp failed:", whatsappResult.reason);
    }

    return NextResponse.json({
      success: true,
      id: docRef.id,
      emailSent: emailResult.status === "fulfilled",
      whatsappSent: whatsappResult.status === "fulfilled",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
