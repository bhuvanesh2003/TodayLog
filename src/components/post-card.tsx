import Link from "next/link";
import { PostDeleteButton } from "@/components/post-delete-button";

export type PostCardUser = {
  name: string | null;
  handle: string;
};

export function PostCard({
  postId,
  authorId,
  viewerId,
  content,
  createdAt,
  user,
}: {
  postId: string;
  authorId: string;
  viewerId?: string | null;
  content: string;
  createdAt: Date;
  user: PostCardUser;
}) {
  const when = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(createdAt);

  const isOwner = !!viewerId && viewerId === authorId;

  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mb-2 flex flex-wrap items-baseline gap-2">
        <Link
          href={`/u/${user.handle}`}
          className="font-semibold text-zinc-900 hover:underline dark:text-zinc-50"
        >
          {user.name?.trim() || user.handle}
        </Link>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          @{user.handle}
        </span>
        <time
          dateTime={createdAt.toISOString()}
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
        >
          {when}
        </time>
      </div>
      <p className="whitespace-pre-wrap text-zinc-800 dark:text-zinc-200">
        {content}
      </p>
      {isOwner ? (
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <Link
            href={`/post/${postId}/edit`}
            className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
          >
            Edit
          </Link>
          <PostDeleteButton postId={postId} />
        </div>
      ) : null}
    </article>
  );
}
