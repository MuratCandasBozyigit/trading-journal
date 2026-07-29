import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SettingsClient } from "@/components/settings-client";
import { ConsentGate } from "@/components/consent-gate";
import type { Profile } from "@/lib/types";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <ConsentGate consentGiven={!!profile?.consent_given_at}>
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Ayarlar</h1>
        <SettingsClient profile={profile as Profile | null} />
      </div>
    </ConsentGate>
  );
}
