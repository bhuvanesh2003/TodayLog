import NextAuth from "next-auth";
import type { NextAuthConfig } from "next-auth";
import { PrismaAdapter } from "@/lib/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { compare } from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { makeHandleFromEmail, makeOAuthHandle } from "@/lib/oauth-handle";

const providers: NextAuthConfig["providers"] = [
  Credentials({
    name: "Email",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    authorize: async (credentials) => {
      const parsed = z
        .object({
          email: z.string().email(),
          password: z.string().min(1),
        })
        .safeParse(credentials);

      if (!parsed.success) {
        return null;
      }

      const user = await prisma.user.findUnique({
        where: { email: parsed.data.email },
      });

      if (!user?.passwordHash) {
        return null;
      }

      const ok = await compare(parsed.data.password, user.passwordHash);
      if (!ok) {
        return null;
      }

      return {
        id: user.id,
        email: user.email ?? undefined,
        name: user.name ?? undefined,
        image: user.image ?? undefined,
        handle: user.handle,
      };
    },
  }),
];

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    Google({
      profile(profile) {
        const email = profile.email;
        if (!email) {
          throw new Error(
            "Google did not return an email. Check your Google OAuth consent screen.",
          );
        }
        return {
          id: profile.sub,
          name: profile.name,
          email,
          emailVerified: profile.email_verified ? new Date() : null,
          image: profile.picture,
          handle: makeHandleFromEmail(email),
        };
      },
    }),
  );
}

if (process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET) {
  providers.push(
    GitHub({
      profile(profile) {
        const email =
          profile.email ??
          `${profile.id}+${profile.login}@users.noreply.github.com`;
        return {
          id: String(profile.id),
          name: profile.name ?? profile.login,
          email,
          image: profile.avatar_url,
          handle: makeOAuthHandle(String(profile.login)),
        };
      },
    }),
  );
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers,
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.handle = user.handle;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.handle = (token.handle as string) ?? "";
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});
