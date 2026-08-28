"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { registerUser } from "@/lib/api";
import { HttpError } from "@/lib/http";

type Status = "idle" | "submitting" | "ok" | "error";

export function RegisterForm() {
  const { dict } = useLocale();
  const t = dict.registerForm;
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await registerUser({
        name: String(data.name ?? ""),
        password: String(data.password ?? ""),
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
        <span className="text-muted">{t.username}</span>
        <input
          required
          name="name"
          autoComplete="username"
          minLength={2}
          maxLength={50}
          className="rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.password}</span>
        <input
          required
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={6}
          className="rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary mt-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-ink disabled:hover:shadow-none"
      >
        {status === "submitting" ? t.submitting : t.submit}
      </button>
      {message ? (
        <p
          className={status === "error" ? "text-sm text-accent" : "text-sm text-muted"}
          role="status"
        >
          {message}
        </p>
      ) : null}
      <p className="text-sm text-muted">
        {t.hasAccount}{" "}
        <Link href="/login" className="text-ink underline decoration-line underline-offset-4">
          {t.goLogin}
        </Link>
      </p>
    </form>
  );
}
