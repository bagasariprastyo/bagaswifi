import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
// import { db } from '@/lib/db'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        // For this specific case, we'll use hardcoded credentials
        // In production, you'd want to hash passwords and check against database
        if (credentials.username === 'bagas' && credentials.password === '24Maret@97') {
          return {
            id: '1',
            email: 'bagas',
            name: 'Admin Sha WiFi',
            role: 'admin'
          }
        }

        // Check database for other users (disabled for now)
        // try {
        //   const user = await db.user.findUnique({
        //     where: {
        //       email: credentials.username
        //     }
        //   })

        //   if (user && user.password === credentials.password) {
        //     return {
        //       id: user.id,
        //       email: user.email,
        //       name: user.name,
        //       role: user.role
        //     }
        //   }
        // } catch (error) {
        //   console.error('Database error during authentication:', error)
        // }

        return null
      }
    })
  ],
  session: {
    strategy: 'jwt' as const
  },
  pages: {
    signIn: '/login'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as string
      }
      return session
    }
  }
}

export default NextAuth(authOptions)