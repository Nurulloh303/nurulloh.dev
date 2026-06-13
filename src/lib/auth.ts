import { compareSync, hashSync } from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/auth/signin" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const adminEmail = process.env.ADMIN_EMAIL || "admin@nurulloh.dev";
        const adminPassword = process.env.ADMIN_PASSWORD || "nurulloh123";

        const fallbackUser = {
          id: "local-admin",
          email: adminEmail,
          name: "Nurulloh Admin",
          role: "admin",
          passwordHash: hashSync(adminPassword, 10),
        };

        try {
          const user = await prisma.user.findUnique({ where: { email: credentials.email } });
          if (user?.passwordHash && compareSync(credentials.password, user.passwordHash)) {
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
            };
          }
        } catch {
          // database optional fallback
        }

        if (credentials.email === fallbackUser.email && compareSync(credentials.password, fallbackUser.passwordHash)) {
          return {
            id: fallbackUser.id,
            email: fallbackUser.email,
            name: fallbackUser.name,
            role: fallbackUser.role,
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as { role?: string }).role || "admin";
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        (session.user as { role?: string }).role = (token.role as string | undefined) ?? "admin";
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
