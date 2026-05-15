"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

const postSchema = z.object({
  content: z.string().trim().min(1).max(2000),
});

export type PostFormState = { error?: string };

export async function createPost(
  _prev: PostFormState | undefined,
  formData: FormData,
) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in." };
  }

  const parsed = postSchema.safeParse({
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { error: "Write something (up to 2000 characters)." };
  }

  await prisma.post.create({
    data: {
      userId: session.user.id,
      content: parsed.data.content,
    },
  });

  revalidatePath("/feed");
  revalidatePath("/explore");
  revalidatePath(`/u/${session.user.handle}`);

  redirect("/feed");
}

export async function updatePost(
  postId: string,
  _prev: PostFormState | undefined,
  formData: FormData,
) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in." };
  }

  const existing = await prisma.post.findFirst({
    where: { id: postId, userId: session.user.id },
  });

  if (!existing) {
    return { error: "Post not found." };
  }

  const parsed = postSchema.safeParse({
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { error: "Write something (up to 2000 characters)." };
  }

  await prisma.post.update({
    where: { id: postId },
    data: { content: parsed.data.content },
  });

  revalidatePath("/feed");
  revalidatePath("/explore");
  revalidatePath(`/u/${session.user.handle}`);
  revalidatePath(`/post/${postId}/edit`);

  redirect("/feed");
}

export type DeletePostResult = { ok?: true; error?: string };

export async function deletePost(postId: string): Promise<DeletePostResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be signed in." };
  }

  const post = await prisma.post.findFirst({
    where: { id: postId, userId: session.user.id },
    include: { user: { select: { handle: true } } },
  });

  if (!post) {
    return { error: "Post not found." };
  }

  await prisma.post.delete({ where: { id: postId } });

  revalidatePath("/feed");
  revalidatePath("/explore");
  revalidatePath(`/u/${post.user.handle}`);

  return { ok: true };
}
