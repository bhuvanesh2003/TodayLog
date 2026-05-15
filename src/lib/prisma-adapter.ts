import type { PrismaClient } from "@prisma/client";
import type { Adapter } from "@auth/core/adapters";

/**
 * Prisma adapter for Auth.js (subset of @auth/prisma-adapter, without WebAuthn).
 * @see https://github.com/nextauthjs/next-auth/blob/main/packages/adapter-prisma/src/index.ts
 */
export function PrismaAdapter(prisma: PrismaClient): Adapter {
  const p = prisma;

  return {
    createUser: ({ id: _id, ...data }) =>
      p.user.create(stripUndefined(data as Record<string, unknown>) as never),
    getUser: (id) => p.user.findUnique({ where: { id } }),
    getUserByEmail: (email) => p.user.findUnique({ where: { email } }),
    async getUserByAccount(provider_providerAccountId) {
      const account = await p.account.findUnique({
        where: { provider_providerAccountId },
        select: { user: true },
      });
      return account?.user ?? null;
    },
    updateUser: ({ id, ...data }) =>
      p.user.update({
        where: { id },
        ...stripUndefined(data as Record<string, unknown>),
      } as never),
    deleteUser: (id) => p.user.delete({ where: { id } }),
    linkAccount: (data) =>
      p.account.create(stripUndefined(data as Record<string, unknown>) as never),
    unlinkAccount: (provider_providerAccountId) =>
      p.account.delete({ where: { provider_providerAccountId } }),
    async getSessionAndUser(sessionToken) {
      const userAndSession = await p.session.findUnique({
        where: { sessionToken },
        include: { user: true },
      });
      if (!userAndSession) return null;
      const { user, ...session } = userAndSession;
      return { user, session };
    },
    createSession: (data) =>
      p.session.create(stripUndefined(data as Record<string, unknown>) as never),
    updateSession: (data) =>
      p.session.update({
        where: { sessionToken: data.sessionToken },
        ...stripUndefined(data as Record<string, unknown>),
      } as never),
    deleteSession: (sessionToken) =>
      p.session.delete({ where: { sessionToken } }),
    async createVerificationToken(data) {
      return p.verificationToken.create(
        stripUndefined(data as unknown as Record<string, unknown>) as never,
      );
    },
    async useVerificationToken(identifier_token) {
      try {
        return await p.verificationToken.delete({
          where: { identifier_token },
        });
      } catch (error: unknown) {
        if (
          error &&
          typeof error === "object" &&
          "code" in error &&
          error.code === "P2025"
        ) {
          return null;
        }
        throw error;
      }
    },
    async getAccount(providerAccountId, provider) {
      return p.account.findFirst({
        where: { providerAccountId, provider },
      });
    },
  } as Adapter;
}

function stripUndefined<T extends Record<string, unknown>>(obj: T) {
  const data: Record<string, unknown> = {};
  for (const key in obj) {
    if (obj[key] !== undefined) data[key] = obj[key];
  }
  return { data };
}
