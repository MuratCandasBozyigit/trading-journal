"use client";

import { ConsentModal } from "@/components/consent-modal";
import { useRouter } from "next/navigation";

export function ConsentGate({
  consentGiven,
  children,
}: {
  consentGiven: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();

  if (!consentGiven) {
    return <ConsentModal onAccepted={() => router.refresh()} />;
  }

  return <>{children}</>;
}
