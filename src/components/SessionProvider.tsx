"use client";

import { ReactNode } from "react";

// In better-auth v1.x, session management is handled via createAuthClient hook
// No SessionProvider component is needed - useSession can be used directly
export function SessionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
