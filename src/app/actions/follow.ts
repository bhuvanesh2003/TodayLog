"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export type FollowState = { error?: string };

export async function toggleFollow(
  targetHandle: string,
): Promise<FollowState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Sign in to follow people." };
  }

  const target = await prisma.user.findUnique({
    where: { handle: targetHandle },
    select: { id: true },
  });

  if (!target) {
    return { error: "User not found." };
  }

  if (target.id === session.user.id) {
    return { error: "You cannot follow yourself." };
  }

  const existing = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: session.user.id,
        followingId: target.id,
      },
    },
  });

  if (existing) {
    await prisma.follow.delete({
      where: { id: existing.id },
    });
  } else {
    await prisma.follow.create({
      data: {
        followerId: session.user.id,
        followingId: target.id,
      },
    });
  }

  revalidatePath("/feed");
  revalidatePath(`/u/${targetHandle}`);
  revalidatePath("/explore");

  return {};
}
