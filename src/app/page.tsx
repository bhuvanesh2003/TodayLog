import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();
  if (session) {
    redirect("/feed");
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
          Web-first · low friction
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Share what you learn or ship every day.
        </h1>
        <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          A small public log of your progress helps others discover ideas and
          take their own next step. No app install required.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/register"
            className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white shadow-sm hover:bg-amber-500"
          >
            Create account
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-zinc-300 px-5 py-2.5 font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Log in
          </Link>
          <Link
            href="/explore"
            className="rounded-xl px-5 py-2.5 font-semibold text-amber-800 underline-offset-4 hover:underline dark:text-amber-300"
          >
            Explore posts
          </Link>
        </div>
      </section>
      <section className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40 sm:grid-cols-3">
        <div>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
            Daily note
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            One short update on what you studied or built keeps the bar low.
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
            Follow & feed
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Build a stream of people whose work nudges you forward.
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
            Iterate in public
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Ship the web app first, then refine from real feedback.
          </p>
        </div>
      </section>
    </div>
  );
}
