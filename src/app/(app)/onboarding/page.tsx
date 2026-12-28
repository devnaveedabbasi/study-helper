"use client";

import { useRouter } from "next/navigation";
import { ProfileForm } from "@/components/account/profile-form";
import { Button, Page } from "@/components/ui";
import { saveProfile } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import type { Profile } from "@/shared/inputs";
import { useSession } from "@/stores/session";

export default function OnboardingPage() {
  const router = useRouter();
  const profile = useSession((s) => s.profile);
  const setProfile = useSession((s) => s.setProfile);

  async function finish(next: Profile | null) {
    await saveProfile(next);
    if (next) setProfile(next);
    router.replace("/books");
  }
  const skip = useAction(() => finish(null));

  return (
    <Page title="Make lessons fit you" intro="Four quick questions. You can change your answers later.">
      <ProfileForm initial={profile} saveLabel="Save and continue" onSave={finish} extra={<Button variant="ghost" busy={skip.busy} onClick={skip.run}>Skip</Button>} />
    </Page>
  );
}
