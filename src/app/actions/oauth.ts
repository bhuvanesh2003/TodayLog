"use server";

import { signIn } from "@/auth";

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/feed" });
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/feed" });
}
