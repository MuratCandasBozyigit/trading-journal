"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ConsentModal } from "@/components/consent-modal";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [needsConsent, setNeedsConsent] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("consent_given_at")
        .eq("id", user.id)
        .single();

      if (!profile?.consent_given_at) {
        setNeedsConsent(true);
        setLoading(false);
      } else {
        router.push("/dashboard");
      }
    }
    checkAuth();
  }, [router]);

  if (loading && !needsConsent) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-pulse">📊</div>
          <p className="text-muted-foreground">Giriş yapılıyor...</p>
        </div>
      </div>
    );
  }

  if (needsConsent) {
    return <ConsentModal onAccepted={() => router.push("/dashboard")} />;
  }

  return null;
}
