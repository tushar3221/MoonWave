"use client";

import { useState, type FormEvent } from "react";
import { LogIn, LogOut, UserRound, UserPlus, X, LoaderCircle, ChevronDown } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";

type Mode = "login" | "register";

export default function AccountAccess({ compact = false }: { compact?: boolean } = {}) {
  const { user, loading, error, login, register, logout, clearError } = useAuth();

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  function closeDialog() {
    setOpen(false);
    clearError();
    setPassword("");
  }

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    clearError();
    setPassword("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);

    try {
      if (mode === "register") {
        await register(displayName.trim(), email.trim(), password);
      } else {
        await login(email.trim(), password);
      }

      setPassword("");
      setDisplayName("");
      setOpen(false);
    } catch {
      // The authentication context provides the visible error message.
    } finally {
      setPending(false);
    }
  }

  async function handleLogout() {
    setPending(true);
    try {
      await logout();
    } catch {
      // Keep the account visible if the server cannot revoke the session.
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="relative space-y-2">
      {loading ? (
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3 text-xs text-violet-200/60">
          <LoaderCircle size={15} className="animate-spin" />
          Checking account…
        </div>
      ) : user && compact ? (
        <details
          className="mw-rail-account-details"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              event.currentTarget.open = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary className="mw-rail-account-summary">
            <span className="mw-rail-avatar" aria-hidden="true" />
            <span className="mw-rail-account-text">
              <span className="mw-rail-account-name" title={user.displayName}>
                {user.displayName}
              </span>
            </span>
            <ChevronDown size={14} className="mw-rail-account-chevron" aria-hidden="true" />
          </summary>
          <div className="mw-rail-account-popover">
            <p className="mw-rail-popover-name">{user.displayName}</p>
            <p className="mw-rail-popover-email">{user.email}</p>
            <button type="button" onClick={handleLogout} disabled={pending} className="mw-rail-logout">
              {pending ? <LoaderCircle size={14} className="animate-spin" /> : <LogOut size={14} />}
              {pending ? "Signing out…" : "Log out"}
            </button>
          </div>
        </details>
      ) : user ? (
        <div className="rounded-xl border border-cyan-300/20 bg-white/[0.035] p-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-violet-500/20 text-cyan-200">
              <UserRound size={17} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">{user.displayName}</p>
              <p className="truncate text-[10px] text-violet-200/60">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={pending}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-violet-100 transition hover:border-rose-300/30 hover:bg-rose-500/10 hover:text-rose-200 disabled:opacity-50"
          >
            {pending ? <LoaderCircle size={14} className="animate-spin" /> : <LogOut size={14} />}
            {pending ? "Signing out…" : "Log out"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setOpen(true);
            clearError();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/25 bg-gradient-to-r from-violet-600/25 to-cyan-500/10 px-3 py-3 text-xs font-bold text-white transition hover:border-cyan-300/50 hover:from-violet-600/40 hover:to-cyan-500/20"
        >
          <LogIn size={15} />
          Log in / Create account
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="moonwave-auth-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-violet-300/20 bg-[#0b081b] p-6 shadow-[0_25px_100px_rgba(0,0,0,0.75)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-violet-500/15 blur-[80px]" />
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Close account dialog"
              className="absolute right-4 top-4 z-10 rounded-full p-2 text-violet-200/60 transition hover:bg-white/10 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-300/80">
                MoonWave Account
              </p>
              <h2 id="moonwave-auth-title" className="mt-2 text-2xl font-black text-white">
                {mode === "login" ? "Welcome back." : "Join the experience."}
              </h2>
              <p className="mt-1 text-sm text-violet-200/60">
                {mode === "login"
                  ? "Sign in to continue your musical journey."
                  : "Create your account and make MoonWave yours."}
              </p>

              <div className="mt-6 grid grid-cols-2 rounded-xl border border-white/10 bg-white/[0.035] p-1">
                <button
                  type="button"
                  onClick={() => changeMode("login")}
                  className={`rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                    mode === "login" ? "bg-violet-500/25 text-white" : "text-violet-200/55 hover:text-white"
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => changeMode("register")}
                  className={`rounded-lg px-3 py-2.5 text-xs font-bold transition ${
                    mode === "register" ? "bg-violet-500/25 text-white" : "text-violet-200/55 hover:text-white"
                  }`}
                >
                  Sign up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {mode === "register" && (
                  <label className="block text-xs font-semibold text-violet-100/80">
                    Display name
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={60}
                      value={displayName}
                      onChange={(event) => setDisplayName(event.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-violet-200/30 focus:border-cyan-300/50"
                    />
                  </label>
                )}

                <label className="block text-xs font-semibold text-violet-100/80">
                  Email address
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-violet-200/30 focus:border-cyan-300/50"
                  />
                </label>

                <label className="block text-xs font-semibold text-violet-100/80">
                  Password
                  <input
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    required
                    minLength={mode === "register" ? 8 : undefined}
                    maxLength={72}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-violet-200/30 focus:border-cyan-300/50"
                  />
                </label>

                {error && (
                  <p role="alert" className="rounded-xl border border-rose-300/20 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-200">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pending ? (
                    <LoaderCircle size={16} className="animate-spin" />
                  ) : mode === "login" ? (
                    <LogIn size={16} />
                  ) : (
                    <UserPlus size={16} />
                  )}
                  {pending ? "Please wait…" : mode === "login" ? "Log in to MoonWave" : "Create account"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
