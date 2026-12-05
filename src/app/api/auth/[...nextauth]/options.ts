import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { authenticateUser } from "@/domains/identity/application/use-case/authenticate-user";
import { PrismaUserRepository } from "@/domains/identity/infrastructure/prisma-user-repository";
import { prisma } from "@/infrastructure/database/prisma";

const users = new PrismaUserRepository();

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "Email or username",
      credentials: {
        identifier: { label: "Email or username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials.password) return null;
        const user = await authenticateUser(
          {
            identifier: credentials.identifier,
            password: credentials.password,
          },
          users,
        );

        return user
          ? {
              id: user.id,
              email: user.email,
              name: user.username,
              username: user.username,
            }
          : null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        if ("username" in user && typeof user.username === "string") {
          token.username = user.username;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.username =
          typeof token.username === "string" ? token.username : null;
      }
      return session;
    },
  },
  pages: { signIn: "/" },
};