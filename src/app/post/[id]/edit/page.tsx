import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { EditPostForm } from "./edit-post-form";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const post = await prisma.post.findFirst({
    where: { id, userId: session.user.id },
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <p>
        <Link
          href="/feed"
          className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
        >
          ← Back to feed
        </Link>
      </p>
      <div>
        <h1 className="text-2xl font-bold">Edit post</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          Update what you shared.
        </p>
      </div>
      <EditPostForm postId={post.id} initialContent={post.content} />
    </div>
  );
}
