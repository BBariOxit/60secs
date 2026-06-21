import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

type AppRole = "admin" | "player";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret:
    process.env.AUTH_SECRET ??
    process.env.NEXTAUTH_SECRET ??
    "60secs-local-development-secret",
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "player1" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Placeholder authentication logic
        if (credentials?.username === "admin" && credentials?.password === "admin") {
          return {
            id: "1",
            name: "Admin User",
            email: "admin@60secs.local",
            role: "admin" satisfies AppRole,
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role =
          "role" in user && user.role === "admin" ? "admin" : "player";
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (
          session.user as typeof session.user & { role: AppRole }
        ).role = token.role === "admin" ? "admin" : "player";
      }

      return session;
    },
  },
});
