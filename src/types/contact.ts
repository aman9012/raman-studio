export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
}

export type ContactSubmitStatus = "idle" | "loading" | "success" | "error";
