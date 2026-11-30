
import type { ReactNode } from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/SignOutButton";

export const instant = false;
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <>
      <div className="mx-auto flex max-w-6xl justify-end px-5 pt-5">
        <SignOutButton />
      </div>
      {children}
    </>
  );
}
