import { notFound } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { PostCard } from "@/components/post-card";
import { FollowButton } from "./follow-button";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const session = await auth();
  const viewerId = session?.user?.id ?? null;

  const user = await prisma.user.findUnique({
    where: { handle },
    select: {
      id: true,
      name: true,
      handle: true,
      bio: true,
      createdAt: true,
    },
  });

  if (!user) {
    notFound();
  }

  const posts = await prisma.post.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: { select: { name: true, handle: true } } },
  });

  let isFollowing = false;
  if (session?.user?.id && session.user.id !== user.id) {
    const f = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: session.user.id,
          followingId: user.id,
        },
      },
    });
    isFollowing = !!f;
  }

  const isOwn = session?.user?.id === user.id;
  const memberSince = new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(user.createdAt);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{user.name ?? user.handle}</h1>
          <p className="text-zinc-500 dark:text-zinc-400">@{user.handle}</p>
          {user.bio ? (
            <p className="mt-3 max-w-prose text-zinc-700 dark:text-zinc-300">
              {user.bio}
            </p>
          ) : null}
          <p className="mt-2 text-xs text-zinc-400">Member since {memberSince}</p>
        </div>
        {!isOwn && session?.user?.id ? (
          <FollowButton handle={user.handle} initialFollowing={isFollowing} />
        ) : null}
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Posts</h2>
        {posts.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">No posts yet.</p>
        ) : (
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.id}>
                <PostCard
                  postId={p.id}
                  authorId={p.userId}
                  viewerId={viewerId}
                  content={p.content}
                  createdAt={p.createdAt}
                  user={p.user}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
