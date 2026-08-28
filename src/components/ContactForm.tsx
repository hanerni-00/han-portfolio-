"use client";

import { FormEvent, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { submitContact } from "@/lib/api";
import { HttpError } from "@/lib/http";

type Status = "idle" | "sending" | "ok" | "error";

export function ContactForm() {
  const { dict } = useLocale();
  const t = dict.contactForm;
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await submitContact({
        name: String(data.name ?? ""),
        email: String(data.email ?? ""),
        message: String(data.message ?? ""),
      });
      form.reset();
      setStatus("ok");
      setMessage(t.success);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof HttpError ? error.message : t.networkError);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.name}</span>
        <input
          required
          name="name"
          autoComplete="name"
          className="rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.email}</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.message}</span>
        <textarea
          required
          name="message"
          rows={5}
          className="resize-y rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-ink disabled:hover:shadow-none"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>
      {message ? (
        <p
          className={status === "error" ? "text-sm text-accent" : "text-sm text-muted"}
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
