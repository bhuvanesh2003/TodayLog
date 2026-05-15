"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerUser, type AuthFormState } from "@/app/actions/auth";

export function RegisterForm() {
  const initial: AuthFormState = {};
  const [state, formAction, pending] = useActionState(registerUser, initial);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error ? (
        <p
          className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800 dark:bg-red-950/50 dark:text-red-200"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Display name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-amber-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-50"
        />
      </div>
      <div>
        <label htmlFor="handle" className="mb-1 block text-sm font-medium">
          Handle
        </label>
        <input
          id="handle"
          name="handle"
          type="text"
          required
          pattern="^[a-z0-9][a-z0-9_-]*$"
          title="Lowercase letters, numbers, underscore or hyphen. 2–32 characters."
          minLength={2}
          maxLength={32}
          autoComplete="username"
          placeholder="your-handle"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-amber-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-50"
        />
        <p className="mt-1 text-xs text-zinc-500">
          Used in your profile URL. Lowercase, e.g.{" "}
          <span className="font-mono">alex</span> or{" "}
          <span className="font-mono">alex_dev</span>.
        </p>
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-amber-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-50"
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-amber-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-50"
        />
        <p className="mt-1 text-xs text-zinc-500">At least 8 characters.</p>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-amber-600 py-2.5 font-semibold text-white hover:bg-amber-500 disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-medium text-amber-700 hover:underline dark:text-amber-400"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
