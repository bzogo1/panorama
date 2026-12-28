"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { clearSavedIds, clearSessionCache } from "@/lib/saved";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className="btn"
      onClick={async () => {
        // Device saves belong to this account; don't hand them to the next reader of this browser.
        clearSavedIds();
        clearSessionCache();
        await authClient.signOut();
        router.push("/");
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
