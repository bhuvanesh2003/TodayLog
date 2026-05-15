import Link from "next/link";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { PostCard } from "@/components/post-card";

export default async function FeedPage() {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  const follows = await prisma.follow.findMany({
    where: { followerId: session.user.id },
    select: { followingId: true },
  });

  const ids = [session.user.id, ...follows.map((f) => f.followingId)];

  const posts = await prisma.post.findMany({
    where: { userId: { in: ids } },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: { select: { name: true, handle: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Your feed</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            Updates from you and people you follow.
          </p>
        </div>
        <Link
          href="/post/new"
          className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
        >
          New post
        </Link>
      </div>

      {follows.length === 0 && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
          You are not following anyone yet. Open{" "}
          <Link href="/explore" className="font-semibold underline">
            Explore
          </Link>{" "}
          to find posts and visit profiles to follow.
        </p>
      )}

      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          No posts yet. Write your first update.
        </p>
      ) : (
        <ul className="space-y-4">
          {posts.map((p) => (
            <li key={p.id}>
              <PostCard
                postId={p.id}
                authorId={p.userId}
                viewerId={session.user.id}
                content={p.content}
                createdAt={p.createdAt}
                user={p.user}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
