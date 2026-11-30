
"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="rounded-lg bg-red-700 px-4 py-2 font-medium text-white hover:bg-red-800"
    >
      Sign Out
    </button>
  );
}
