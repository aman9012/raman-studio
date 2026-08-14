import { NextResponse } from "next/server";

import { firestore } from "@/lib/firebase-admin";
// import { resend } from "@/lib/resend";
// import { site } from "@/lib/site";
// import { twilioClient } from "@/lib/twilio";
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

    // Save the contact submission to Firebase.
    const docRef = await firestore
      .collection("contactSubmissions")
      .add(submission);

    /*
    // ============================================================
    // RESEND EMAIL NOTIFICATION — TEMPORARILY DISABLED
    // Uncomment this section later when Resend is configured.
    // ============================================================

    const notifyEmail = process.env.CONTACT_EMAIL_TO;

    const emailResult = notifyEmail
      ? await resend.emails.send({
          from:
            process.env.CONTACT_EMAIL_FROM ??
            "onboarding@resend.dev",
          to: notifyEmail,
          subject: `New enquiry from ${name} — ${site.name}`,
          html: `
            <h2>New enquiry from the ${site.name} website</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Service:</strong> ${submission.service}</p>
            <p><strong>Event date:</strong> ${
              submission.eventDate ?? "Not specified"
            }</p>
            <p><strong>Message:</strong><br/>${message.replace(
              /\n/g,
              "<br/>"
            )}</p>
          `,
        })
      : null;


    // ============================================================
    // TWILIO WHATSAPP NOTIFICATION — TEMPORARILY DISABLED
    // Uncomment this section later when Twilio is configured.
    // ============================================================

    const notifyWhatsApp = process.env.OWNER_WHATSAPP_TO;

    const whatsappResult = notifyWhatsApp
      ? await twilioClient.messages.create({
          from: process.env.TWILIO_WHATSAPP_FROM,
          to: notifyWhatsApp,
          body:
            `New enquiry — ${name} (${phone})\n` +
            `Service: ${submission.service}\n` +
            `${message.slice(0, 200)}`,
        })
      : null;
    */

    // Firebase is currently the only active contact-system service.
    return NextResponse.json({
      success: true,
      id: docRef.id,
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}