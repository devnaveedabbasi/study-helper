"use client";

import { useRouter } from "next/navigation";
import { ProfileForm } from "@/components/profile-form";
import { Button, Page } from "@/components/ui";
import { DEFAULT_PROFILE, saveProfile } from "@/mock/api";
import type { Profile } from "@/mock/types";

export default function OnboardingPage() {
  const router = useRouter();

  async function finish(profile: Profile | null) {
    await saveProfile(profile);
    router.replace("/books");
  }

  return (
    <Page title="Make lessons fit you" intro="Four quick questions. You can change your answers later.">
      <ProfileForm
        initial={DEFAULT_PROFILE}
        saveLabel="Save and continue"
        onSave={finish}
        extra={<Button variant="ghost" onClick={() => finish(null)}>Skip</Button>}
      />
    </Page>
  );
}
