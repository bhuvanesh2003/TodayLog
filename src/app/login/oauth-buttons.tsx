import { signInWithGitHub, signInWithGoogle } from "@/app/actions/oauth";

export function OAuthButtons() {
  const google =
    !!process.env.AUTH_GOOGLE_ID && !!process.env.AUTH_GOOGLE_SECRET;
  const github =
    !!process.env.AUTH_GITHUB_ID && !!process.env.AUTH_GITHUB_SECRET;

  if (!google && !github) {
    return (
      <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-400">
        OAuth is not configured. Add{" "}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          AUTH_GOOGLE_ID
        </code>{" "}
        /{" "}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
          AUTH_GOOGLE_SECRET
        </code>{" "}
        or GitHub equivalents in{" "}
        <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">.env</code>
        , then restart the dev server.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        Or continue with
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
        {google ? (
          <form action={signInWithGoogle}>
            <button
              type="submit"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 shadow-sm hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 sm:w-auto"
            >
              Google
            </button>
          </form>
        ) : null}
        {github ? (
          <form action={signInWithGitHub}>
            <button
              type="submit"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 shadow-sm hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 sm:w-auto"
            >
              GitHub
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
