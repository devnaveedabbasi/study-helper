"use client";

import { useState } from "react";
import { ProfileForm } from "@/components/account/profile-form";
import { Page } from "@/components/ui";
import { saveProfile } from "@/lib/api-client";
import { useSession } from "@/stores/session";

export default function ProfilePage() {
  const profile = useSession((s) => s.profile);
  const setProfile = useSession((s) => s.setProfile);
  const [saved, setSaved] = useState(false);
  return (
    <Page title="Profile" intro="Your answers shape every new lesson.">
      <ProfileForm
        initial={profile}
        saveLabel="Save"
        onSave={async (next) => {
          setSaved(false);
          await saveProfile(next);
          setProfile(next);
          setSaved(true);
        }}
        extra={<p role="status" className="self-center text-sm text-soft">{saved && "Saved"}</p>}
      />
    </Page>
  );
}
