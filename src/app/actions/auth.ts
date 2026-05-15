"use server";

import { hash } from "bcryptjs";
import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import prisma from "@/lib/prisma";

const registerSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  handle: z
    .string()
    .min(2)
    .max(32)
    .regex(/^[a-z0-9][a-z0-9_-]*$/),
});

export type AuthFormState = {
  error?: string;
};

export async function registerUser(
  _prev: AuthFormState | undefined,
  formData: FormData,
) {
  const raw = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? ""),
    handle: String(formData.get("handle") ?? "")
      .trim()
      .toLowerCase(),
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: "Please check your details and try again." };
  }

  const passwordHash = await hash(parsed.data.password, 12);

  try {
    await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        passwordHash,
        handle: parsed.data.handle,
      },
    });
  } catch (e: unknown) {
    const code = e && typeof e === "object" && "code" in e ? e.code : null;
    if (code === "P2002") {
      return { error: "That email or handle is already taken." };
    }
    return { error: "Something went wrong. Please try again." };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/feed",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return {
        error: "Account created but sign-in failed. Try logging in.",
      };
    }
    throw err;
  }
}

export async function loginUser(
  _prev: AuthFormState | undefined,
  formData: FormData,
) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/feed",
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw err;
  }
}

export async function signOutUser() {
  await signOut({ redirectTo: "/" });
}
