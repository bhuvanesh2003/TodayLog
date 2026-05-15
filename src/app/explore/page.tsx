import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { PostCard } from "@/components/post-card";

export default async function ExplorePage() {
  const session = await auth();
  const viewerId = session?.user?.id ?? null;

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, handle: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Explore</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Recent public posts from the community.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          No posts yet. Be the first to share something.
        </p>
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
    </div>
  );
}
