"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Header } from "@/components/header";
import { Loading } from "@/components/ui";
import { useApi } from "@/lib/use-api";
import { getUser } from "@/mock/api";

export default function AppLayout({ children }: LayoutProps<"/">) {
  const router = useRouter();
  const user = useApi("user", getUser);

  useEffect(() => {
    if (user === null) router.replace("/login");
  }, [user, router]);

  if (!user) return <Loading />;
  return (
    <>
      <Header user={user} />
      {children}
    </>
  );
}
