"use client";

import { useState, type FormEvent } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { validateContactForm } from "@/lib/validation";
import type { ContactFormData, ContactFormErrors } from "@/types";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

const emptyForm: ContactFormData = { name: "", email: "", subject: "", message: "" };

function readContactFormData(form: HTMLFormElement): ContactFormData {
  const formData = new FormData(form);
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "sending" | "sent" | "unconfigured" | "failed">("idle");
  const update = (field: keyof ContactFormData, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedValues = readContactFormData(event.currentTarget);
    setValues(submittedValues);
    const validation = validateContactForm(submittedValues);
    setErrors(validation);
    if (Object.keys(validation).length > 0) { setStatus("invalid"); return; }
    if (!portfolioConfig.contact.formEndpoint) {
      setStatus("unconfigured");
      setErrors({});
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(portfolioConfig.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submittedValues),
      });
      if (response.status === 503) {
        setStatus("unconfigured");
        return;
      }
      if (!response.ok) throw new Error("Contact request failed");
      setStatus("sent");
      setValues(emptyForm);
    } catch (error) {
      console.error("Contact form submission failed", error);
      setStatus("failed");
    }
  };

  const validateField = (field: keyof ContactFormData, form: HTMLFormElement | null) => {
    if (!form) return;
    const currentValues = readContactFormData(form);
    setValues(currentValues);
    const fieldError = validateContactForm(currentValues)[field];
    setErrors((current) => ({ ...current, [field]: fieldError }));
  };

  return <form onSubmit={submit} noValidate className="space-y-5">
    {(["name", "email", "subject", "message"] as const).map((field) => <div key={field}>
      <Label htmlFor={`contact-${field}`} required>{field[0].toUpperCase() + field.slice(1)}</Label>
      {field === "message"
        ? <Input as="textarea" id={`contact-${field}`} name={field} value={values[field]} onChange={(event) => update(field, event.target.value)} onBlur={(event) => validateField(field, event.currentTarget.form)} error={errors[field]} required />
        : <Input id={`contact-${field}`} name={field} type={field === "email" ? "email" : "text"} value={values[field]} onChange={(event) => update(field, event.target.value)} onBlur={(event) => validateField(field, event.currentTarget.form)} error={errors[field]} required />}
    </div>)}
    <button className="rounded-full bg-electric px-6 py-3 text-sm font-medium text-black transition hover:shadow-glow disabled:opacity-50" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send Message"}</button>
    {status === "invalid" && <p role="alert" className="text-sm text-red-300">Please correct the highlighted fields.</p>}
    {status === "sent" && <p role="status" className="text-sm text-emerald-300">Your message has been sent. Thank you for reaching out.</p>}
    {status === "unconfigured" && <p role="status" className="text-sm text-neutral-400">Email delivery is still being configured. Please email {portfolioConfig.social.email} directly.</p>}
    {status === "failed" && <p role="alert" className="text-sm text-amber-200">Your message could not be sent. Please use the email link to get in touch.</p>}
  </form>;
}
