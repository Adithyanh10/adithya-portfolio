import type { ContactFormData, ContactFormErrors } from "@/types";

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!data.name.trim()) errors.name = "Please enter your name.";
  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(data.email)) errors.email = "Please enter a valid email address.";
  if (!data.subject.trim()) errors.subject = "Please enter a subject.";
  if (!data.message.trim()) errors.message = "Please enter a message.";
  return errors;
}
