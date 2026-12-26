"use client";

import { useState } from "react";
import { ProfileForm } from "@/components/profile-form";
import { Loading, Page } from "@/components/ui";
import { refresh, useApi } from "@/lib/use-api";
import { getProfile, saveProfile } from "@/mock/api";

export default function ProfilePage() {
  const profile = useApi("profile", getProfile);
  const [saved, setSaved] = useState(false);
  if (!profile) return <Loading />;
  return (
    <Page title="Profile" intro="Your answers shape every lesson.">
      <ProfileForm
        initial={profile}
        saveLabel="Save"
        onSave={async (next) => {
          setSaved(false);
          await saveProfile(next);
          refresh();
          setSaved(true);
        }}
        extra={<p role="status" className="self-center text-sm text-soft">{saved && "Saved"}</p>}
      />
    </Page>
  );
}
