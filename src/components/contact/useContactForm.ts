"use client";

import { useState, type FormEvent } from "react";

import type { ContactFormData, ContactSubmitStatus } from "@/types/contact";

const initialData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  eventDate: "",
  message: "",
};

export default function useContactForm() {
  const [data, setData] = useState<ContactFormData>(initialData);
  const [status, setStatus] = useState<ContactSubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>, honeypotValue: string) {
    event.preventDefault();

    // A filled honeypot means a bot submitted the form — pretend success
    // and stop, no need to hit the API at all.
    if (honeypotValue) {
      setStatus("success");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setData(initialData);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  }

  return { data, updateField, status, errorMessage, submit };
}
