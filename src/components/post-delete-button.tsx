"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deletePost } from "@/app/actions/post";

export function PostDeleteButton({ postId }: { postId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Delete this post? This cannot be undone.")) {
          return;
        }
        startTransition(async () => {
          const result = await deletePost(postId);
          if (result.error) {
            window.alert(result.error);
            return;
          }
          router.refresh();
        });
      }}
      className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50 dark:text-red-400"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
