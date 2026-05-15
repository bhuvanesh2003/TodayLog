import Link from "next/link";
import type { Session } from "next-auth";
import { signOutUser } from "@/app/actions/auth";

function SignOutButton() {
  return (
    <form action={signOutUser}>
      <button
        type="submit"
        className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        Sign out
      </button>
    </form>
  );
}

export function SiteHeader({ session }: { session: Session | null }) {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-4 px-4">
        <Link
          href={session ? "/feed" : "/"}
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Todaylog
        </Link>
        <nav className="flex items-center gap-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/explore" className="hover:text-zinc-900 dark:hover:text-zinc-100">
            Explore
          </Link>
          {session ? (
            <>
              <Link href="/feed" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                Feed
              </Link>
              <Link href="/post/new" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                New post
              </Link>
              <Link
                href={`/u/${session.user.handle}`}
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Profile
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Register
              </Link>
              <Link
                href="/login"
                className="rounded-lg bg-amber-600 px-3 py-1.5 text-white hover:bg-amber-500"
              >
                Log in
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
