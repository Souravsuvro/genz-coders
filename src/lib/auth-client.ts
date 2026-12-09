"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : undefined,
});

// Only export methods that exist on the client type.
// Password-reset is handled optionally inside /login (needs a mail provider).
export const { signIn, signUp, signOut, useSession } = authClient;
