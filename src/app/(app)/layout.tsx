import { redirect } from "next/navigation";
import { Header } from "@/components/layout/header";
import { getSessionUser, publicUser } from "@/server/auth/session";
import { SessionProvider } from "@/stores/session";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return (
    <SessionProvider user={publicUser(user)}>
      <Header />
      {children}
    </SessionProvider>
  );
}
