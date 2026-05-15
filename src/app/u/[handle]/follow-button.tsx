"use client";

import { useState, useTransition } from "react";
import { toggleFollow } from "@/app/actions/follow";

export function FollowButton({
  handle,
  initialFollowing,
}: {
  handle: string;
  initialFollowing: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        const next = !following;
        setFollowing(next);
        startTransition(async () => {
          const res = await toggleFollow(handle);
          if (res.error) {
            setFollowing(!next);
          }
        });
      }}
      className={
        following
          ? "rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
          : "rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
      }
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
