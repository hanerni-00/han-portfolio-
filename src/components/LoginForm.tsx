"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { getSession, loginUser, logoutUser } from "@/lib/api";
import { HttpError } from "@/lib/http";

type Status = "idle" | "submitting" | "ok" | "error";
type SessionUser = { id: number; name: string } | null;

export function LoginForm() {
  const { dict } = useLocale();
  const t = dict.loginForm;
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<SessionUser>(null);
  const [loadingSession, setLoadingSession] = useState(true);

  useEffect(() => {
    getSession()
      .then((result) => setUser(result.user))
      .finally(() => setLoadingSession(false));
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const result = await loginUser({
        name: String(data.name ?? ""),
        password: String(data.password ?? ""),
      });
      setUser(result.user);
      setStatus("ok");
      setMessage(t.welcome(result.user.name));
      form.reset();
      router.refresh();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof HttpError ? error.message : t.networkError);
    }
  }

  async function onLogout() {
    await logoutUser();
    setUser(null);
    setStatus("idle");
    setMessage(t.loggedOut);
    router.refresh();
  }

  if (loadingSession) {
    return <p className="text-sm text-muted">{t.loadingSession}</p>;
  }

  if (user) {
    return (
      <div className="grid gap-4">
        <p className="text-sm text-muted">
          {t.currentUser}
          <span className="text-ink">{user.name}</span>
        </p>
        <button
          type="button"
          onClick={onLogout}
          className="w-fit border border-line px-6 py-3 text-sm transition-colors hover:border-ink"
        >
          {t.logout}
        </button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.username}</span>
        <input
          required
          name="name"
          autoComplete="username"
          className="rounded-sm border border-line bg-paper px-3 py-2.5 outline-none ring-accent/30 focus:ring-2"
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">{t.password}</span>
        <input
          required
          type="password"
          name="password"
          autoComplete="current-password"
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
        {t.noAccount}{" "}
        <Link href="/register" className="text-ink underline decoration-line underline-offset-4">
          {t.goRegister}
        </Link>
      </p>
    </form>
  );
}
