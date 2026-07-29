import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardClient } from "@/components/dashboard-client";
import { ConsentGate } from "@/components/consent-gate";
import type { Trade } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("consent_given_at, display_name")
    .eq("id", user.id)
    .single();

  const { data: trades } = await supabase
    .from("trades")
    .select("*")
    .is("deleted_at", null)
    .order("opened_at", { ascending: false });

  return (
    <ConsentGate consentGiven={!!profile?.consent_given_at}>
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">
          Merhaba{profile?.display_name ? `, ${profile.display_name}` : ""} 👋
        </h1>
        <p className="text-muted-foreground mb-6">Trading özetin</p>
        <DashboardClient trades={(trades ?? []) as Trade[]} />
      </div>
    </ConsentGate>
  );
}
