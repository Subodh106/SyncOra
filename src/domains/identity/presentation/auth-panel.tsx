"use client";

import { getSession, signIn, signOut } from "next-auth/react";
import type { Session } from "next-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type AuthPanelProps = {
  googleConfigured: boolean;
};

export function AuthPanel({ googleConfigured }: AuthPanelProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    getSession()
      .then((currentSession) => {
        if (active) setSession(currentSession);
      })
      .catch(() => {
        if (active) setError("Could not verify your sign-in status.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (mode === "register") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, username, password }),
        });
        const result = (await response.json()) as { error?: string };

        if (!response.ok) {
          setError(result.error ?? "Could not create your account.");
          return;
        }
      }

      const result = await signIn("credentials", {
        identifier: mode === "register" ? email : username || email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(
          mode === "register"
            ? "Account created, but sign-in failed. Please sign in."
            : "Invalid email/username or password.",
        );
        if (mode === "register") setMode("login");
        return;
      }

      setSession(await getSession());
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading your account…</p>;
  }

  if (session?.user) {
    return (
      <section className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-xl">
        <p className="text-sm font-medium text-muted-foreground">Signed in as</p>
        <h1 className="mt-2 break-all text-2xl font-semibold">
          {session.user.username ?? session.user.email}
        </h1>
        <p className="mt-1 break-all text-sm text-muted-foreground">
          {session.user.email}
        </p>
        <button
          className="mt-8 w-full rounded-xl bg-primary px-4 py-3 font-medium text-primary-foreground disabled:opacity-60"
          onClick={() => signOut({ callbackUrl: "/" })}
          type="button"
        >
          Sign out
        </button>
      </section>
    );
  }

  return (
    <section className="w-full max-w-md rounded-3xl border bg-card p-8 shadow-xl sm:p-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          SyncOra
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "login"
            ? "Sign in to continue to your workspace."
            : "Get started with your email and a username."}
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 rounded-xl bg-muted p-1">
        {(["login", "register"] as const).map((nextMode) => (
          <button
            aria-pressed={mode === nextMode}
            className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition ${
              mode === nextMode ? "bg-background shadow-sm" : "text-muted-foreground"
            }`}
            key={nextMode}
            onClick={() => {
              setMode(nextMode);
              setError("");
            }}
            type="button"
          >
            {nextMode === "login" ? "Sign in" : "Register"}
          </button>
        ))}
      </div>

      <button
        className="flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
        disabled={busy || !googleConfigured}
        onClick={() => signIn("google", { callbackUrl: "/" })}
        type="button"
      >
        <span aria-hidden="true" className="font-bold text-base text-blue-600">
          G
        </span>
        Continue with Google
      </button>
      {!googleConfigured && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Add Google OAuth credentials to enable Google sign-in.
        </p>
      )}
      <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        OR CONTINUE WITH EMAIL
        <span className="h-px flex-1 bg-border" />
      </div>

      <form className="space-y-4" onSubmit={submit}>
        {mode === "register" && (
          <label className="block space-y-2 text-sm font-medium">
            Username
            <input
              autoComplete="username"
              className="w-full rounded-xl border bg-background px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-ring"
              maxLength={32}
              minLength={3}
              onChange={(event) => setUsername(event.target.value)}
              pattern="[A-Za-z0-9_]{3,32}"
              placeholder="your_username"
              required
              value={username}
            />
          </label>
        )}
        {mode === "login" && (
          <label className="block space-y-2 text-sm font-medium">
            Email or username
            <input
              autoComplete="username"
              className="w-full rounded-xl border bg-background px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-ring"
              onChange={(event) => {
                setEmail(event.target.value);
                setUsername(event.target.value);
              }}
              placeholder="you@example.com or username"
              required
              value={email}
            />
          </label>
        )}
        {mode === "register" && (
          <label className="block space-y-2 text-sm font-medium">
            Email
            <input
              autoComplete="email"
              className="w-full rounded-xl border bg-background px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-ring"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
            />
          </label>
        )}
        <label className="block space-y-2 text-sm font-medium">
          Password
          <input
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            className="w-full rounded-xl border bg-background px-4 py-3 font-normal outline-none transition focus:ring-2 focus:ring-ring"
            maxLength={128}
            minLength={mode === "register" ? 8 : undefined}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
            required
            type="password"
            value={password}
          />
        </label>
        {error && (
          <p aria-live="polite" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <button
          className="w-full rounded-xl bg-primary px-4 py-3 font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={busy}
          type="submit"
        >
          {busy
            ? "Please wait…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
        By continuing, you agree to use SyncOra responsibly and keep your sign-in
        credentials secure.
      </p>
    </section>
  );
}
