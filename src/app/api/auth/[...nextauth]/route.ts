import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
  providers: [
  CredentialsProvider({
      id: "credentials",
      name: "Login1",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        return {
          id: "1",
          name: "John Smith",
        }
      },
    }),
  ]
})

export { handler as GET, handler as POST }