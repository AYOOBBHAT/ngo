"use client";

import { useState, type FormEvent } from "react";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";
import { contactPlaceholders, org } from "@/content/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone.trim() && !/^[\d\s+\-()]{7,20}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    // No backend wired — client validation only.
    setSubmitted(true);
  }

  return (
    <SectionReveal
      as="section"
      id="contact"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Contact</p>
            <h2
              id="contact-heading"
              className="font-display text-4xl tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Let&apos;s make a difference together.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Reach out to learn more about {org.name}, ask a question, or
              explore ways to support the foundation.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-soft">
                  Address
                </dt>
                <dd className="mt-2 text-sm text-foreground sm:text-base">
                  Kupwara, Jammu &amp; Kashmir, India
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-soft">
                  Email
                </dt>
                <dd className="mt-2">
                  <span className="placeholder-field">{contactPlaceholders.email}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-soft">
                  Phone
                </dt>
                <dd className="mt-2">
                  <span className="placeholder-field">{contactPlaceholders.phone}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-soft">
                  Social
                </dt>
                <dd className="mt-2">
                  <span className="placeholder-field">
                    {contactPlaceholders.social.facebook}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-[var(--shadow-sm)] sm:p-8 md:p-10">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <Field
                id="name"
                label="Name"
                value={values.name}
                error={errors.name}
                autoComplete="name"
                onChange={(v) => setValues((s) => ({ ...s, name: v }))}
              />
              <Field
                id="email"
                label="Email"
                type="email"
                value={values.email}
                error={errors.email}
                autoComplete="email"
                onChange={(v) => setValues((s) => ({ ...s, email: v }))}
              />
              <Field
                id="phone"
                label="Phone"
                type="tel"
                value={values.phone}
                error={errors.phone}
                autoComplete="tel"
                optional
                onChange={(v) => setValues((s) => ({ ...s, phone: v }))}
              />
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) =>
                    setValues((s) => ({ ...s, message: e.target.value }))
                  }
                  className="w-full resize-y rounded-2xl border border-border-strong bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-soft focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder="How can we help?"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 text-sm text-red-700" role="alert">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
              </Button>

              {submitted ? (
                <p
                  className="rounded-2xl border border-accent/20 bg-accent-soft/60 px-4 py-3 text-sm text-foreground"
                  role="status"
                >
                  Form validated locally. Message sending is not connected yet —
                  wire this form to your email or CRM backend when ready. Your
                  entries were not transmitted.
                </p>
              ) : (
                <p className="text-xs text-muted-soft">
                  This form validates on your device only. It does not send
                  messages until a backend is connected.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-muted-soft">(optional)</span>
        ) : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-2xl border border-border-strong bg-background/60 px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-soft focus:border-accent focus:ring-2 focus:ring-accent/20"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
