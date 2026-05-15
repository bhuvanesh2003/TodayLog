"use client";

import { useActionState } from "react";
import { updatePost, type PostFormState } from "@/app/actions/post";

export function EditPostForm({ postId, initialContent }: { postId: string; initialContent: string }) {
  const initial: PostFormState = {};
  const [state, formAction, pending] = useActionState(
    updatePost.bind(null, postId),
    initial,
  );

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
        <label htmlFor="content" className="mb-1 block text-sm font-medium">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={10}
          maxLength={2000}
          defaultValue={initialContent}
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none ring-amber-500 focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-50"
        />
        <p className="mt-1 text-xs text-zinc-500">Up to 2000 characters.</p>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-amber-600 px-5 py-2.5 font-semibold text-white hover:bg-amber-500 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
