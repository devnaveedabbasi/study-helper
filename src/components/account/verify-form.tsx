"use client";

import { verifyEmail, type Account } from "@/lib/api-client";
import { useEnter } from "@/lib/use-enter";
import { AccountForm, accountLink } from "./account-form";
import { CodeField } from "./code-field";

export function VerifyForm({ account, onBack }: { account: Account; onBack: () => void }) {
  const enter = useEnter();
  return (
    <AccountForm
      title="Check your email"
      intro={<>We sent a code to <strong>{account.email}</strong>.</>}
      button="Confirm email"
      onSubmit={async (read) => enter(await verifyEmail({ ...account, code: read("code") }))}
      footer={<button type="button" onClick={onBack} className={accountLink}>Use another email</button>}
    >
      <CodeField email={account.email} purpose="verify" />
    </AccountForm>
  );
}
