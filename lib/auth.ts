import { NextAuthOptions, getServerSession as nextAuthGetServerSession } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// Admin emails from environment variable
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/join",
    error: "/join",
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image;
        // Check if user is admin
        token.isAdmin = ADMIN_EMAILS.includes((user.email || "").toLowerCase());
        // Default to free tier, can be upgraded via Stripe webhook
        token.tier = "free";
      }
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = token.picture as string;
        session.user.isAdmin = token.isAdmin as boolean;
        session.user.tier = (token.tier as string) || "free";
      }
      return session;
    },
    async signIn({ user }) {
      // Allow all sign-ins
      console.log(`[Auth] User signed in: ${user.email} (admin: ${ADMIN_EMAILS.includes((user.email || "").toLowerCase())})`);
      return true;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getServerSession() {
  return nextAuthGetServerSession(authOptions);
}

/**
 * Check if the current user is an admin
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getServerSession();
  return session?.user?.isAdmin === true;
}

/**
 * Check if the current user has a paid subscription
 */
export async function isPaidUser(): Promise<boolean> {
  const session = await getServerSession();
  const tier = session?.user?.tier;
  return tier === "pro" || tier === "professional" || tier === "enterprise";
}

/**
 * Get current user's tier
 */
export async function getUserTier(): Promise<string> {
  const session = await getServerSession();
  return session?.user?.tier || "free";
}

// Type augmentation for session
declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      isAdmin?: boolean;
      tier?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    accessToken?: string;
    isAdmin?: boolean;
    tier?: string;
  }
}
