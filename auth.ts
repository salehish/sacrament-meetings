
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        const email = process.env.AUTH_ADMIN_EMAIL;
        const passwordHash = process.env.AUTH_ADMIN_PASSWORD_HASH;

        if (
          !email ||
          !passwordHash ||
          credentials.email !== email ||
          typeof credentials.password !== "string"
        ) {
          return null;
        }

        const passwordIsValid = await bcrypt.compare(
          credentials.password,
          passwordHash
        );

        if (!passwordIsValid) {
          return null;
        }

        return {
          id: "bishopric-admin",
          name: "Bishopric Administrator",
          email,
        };
      },
    }),
  ],
});
